/**
 * This uses Response as an event. 
 * When this class is initiated by something = new qxDesktop.tools.message(message)
 * then it needs to send the message to be sent and listen for the Response event.
 * To actually send after setting the listener, use something.send and it will ultimately fire the Response event
 * which can be used to retreive the data received.
 * This is done by response = something.Response.getData();
 * 
 * Then use response like this in the code:
 * Information I need = response.JSON_KEY or possibly getDecryption(response.JSON_KEY)
 * 
 */

qx.Class.define("qxDesktop.AI", {
	extend : qx.io.request.Xhr,
	
	events : {
		"Response" : "qx.event.type.Data"
	},
	
	members : {
		SERVER: "https://qxDesktop.com/AI.php",
		TIMEOUT: 25000,
		
		Fail : function (){
			this.removeListener("success", this.Success, this);
			this.removeListener("statusError", this.Fail, this);
			//TODO: Fire the Response event with a fail message 
			//use the popup.Error with Error, Number, Message, DebugInfo in base64 ecoding as Data.Error, Data.Number, ETc.
		},
		
		Success : function (data) {
			
			//remove listeners:
			this.removeListener("success", this.Success, this);
			this.removeListener("statusError", this.Fail, this);
			//get the message:
			var response = data.getTarget().getResponse();
			//check for error message and kick to popup Error then kill this with no Response
			//TODO: This error popup should do all the math to turn itself on. Should just be invoked.
			if (response.Error != undefined) {
				var Error = new qxDesktop.popup.Error( response ); 
				var x = parseInt(qx.bom.Viewport.getWidth()/2);
				if (x > 400) {
					x -= 200;
				} else {
					x = 0;
				}
				var y = parseInt(qx.bom.Viewport.getHeight()/2);
				if (y > 300) {
					y -= 150;
				} else {
					y = 0;
				}
				
				Error.moveTo(x,y);
				Error.setWidth(400);
				Error.setHeight(300);
				Error.open();
			} else {
				
				//TODO: Check response.Result for pass/fail, if Fail set popup window
				//		if pass go ahead and continue
				//if message contains a Data Field, decrypt here and pass on as an object
				if (response.DATA != undefined) {
					
					var jsonstring = qxDesktop.functions.scripts.getDecryption(response.DATA);
					if (qxDesktop.constants.User.Level == 100) {
						console.log(jsonstring);
					}
					response.DATA = JSON.parse(jsonstring);
					//below is how everything should be using it, but a few places still had all caps.
					response.Data = response.DATA;
					
				}
				
				if (response.SERVER_KEY != undefined) {
					//on server key need to finish updating keys:
					qxDesktop.functions.scripts.SERVER_KEY = response.SERVER_KEY;
					qxDesktop.functions.scripts.P_KEY = response.P_KEY;
					qxDesktop.functions.scripts.G_KEY = response.G_KEY;
					qxDesktop.functions.scripts.PRI_KEY = null;
					
					//now need to build and send a Public Key to the server:
					var cPubKey = qxDesktop.functions.scripts.getPublicKey();
					//prepare Public Key message:
					var message = {"SOURCE":"users_LoginKeys", "MSG":"setClientKey", "DATA":"decrypted:"+cPubKey};
					//Prepare REQUEST
					this.setUrl(this.SERVER);
					this.setMethod("POST");
					this.setParser("json");
					this.setTimeout(this.TIMEOUT);
					this.setRequestData(message);
					//add the listener back on
					this.addListener("success", this.Success, this);
					//send the request:
					this.send();
					
				} else if (response.RESULT != undefined) {
					if (response.RESULT == "BUFFER") {
						switch (response.PACKET) {
							case "LAST":
								console.log("last buffer packet received");
								var jsonstring = qxDesktop.functions.scripts.getDecryption(response.BUFFER);
								qxDesktop.functions.scripts.DATA_BUFFER += jsonstring;
								console.log(qxDesktop.functions.scripts.DATA_BUFFER);
								response.Data = JSON.parse(qxDesktop.functions.scripts.DATA_BUFFER);
								//now fire Response
								this.fireDataEvent("Response", response);
							break;
							case "FIRST":
								//establish and empty string for Buffer.
								console.log("starting to receive a buffer");
								qxDesktop.functions.scripts.DATA_BUFFER = '';
							default:
								//add this response to the DataBuffer
								console.log("another packet received");
								var jsonstring = qxDesktop.functions.scripts.getDecryption(response.BUFFER);
								
								qxDesktop.functions.scripts.DATA_BUFFER += jsonstring;
								
								var message = {"SOURCE":"fifoBuffer", "MSG":"sendNext", "DATA":"decrypted:BufferManager"};
								//Prepare REQUEST
								this.setUrl(this.SERVER);
								this.setMethod("POST");
								this.setParser("json");
								this.setTimeout(this.TIMEOUT);
								this.setRequestData(message);
								//add the listener back on
								this.addListener("success", this.Success, this);
								//send the request:
								this.send();
							break;
						}
						if (response.PACKETS > 0) {
							qxDesktop.functions.scripts.DATA_BUFFER 
						}
						
						
					} else {
						//not a Buffer so send response:
						this.fireDataEvent("Response", response);
					}
					
				} else {
					//no Server Key or RESULT just fire response:
					this.fireDataEvent("Response", response);
				}
			}
		},
		
		updateKeys : function (){
			//update Keys will automatically build keys into the statics.
			//This can be used from Application on load and from Login or any security update point
			
			//prepare first message
			var message = {"SOURCE":"Users", "MSG":"updateKeys", "DATA":qxDesktop.functions.scripts.getEncryption('{"nineteen":"99"}')};
			//Prepare REQUEST
			this.setUrl(this.SERVER);
			this.setMethod("POST");
			this.setParser("json");
			this.setTimeout(this.TIMEOUT);
			this.setRequestData(message);
			this.addListener("statusError", this.Fail, this);
			this.addListener("success", this.Success, this);
			//send request
			this.send();
			
		}
	},

	construct : function(source, msg, data, encryption) {
		this.base(arguments);
		//TODO:add a Loading page cover at construct of APPI, and then when Firing response remove it. This page alone will control the loader.
		
		//check for required paramaters:
		if (!source || !msg) {
			//do nothing for now;
			//this class gets built with no source or msg in order to issue an update keys command
		} else {
			//prepare message:
			if (!data) {
				var message = {"SOURCE":source, "MSG":msg, "DATA":qxDesktop.functions.scripts.getEncryption('{"nineteen":"19"}')};
			} else {
				if (encryption == true) {
					//encrypt data field
					var message = {"SOURCE":source, "MSG":msg, "DATA":qxDesktop.functions.scripts.getEncryption(data)};
				} else {
					//no encryption
					var message = {"SOURCE":source, "MSG":msg, "DATA":"decrypted:"+data};
				}
			}
			//Prepare message statement and send it
			this.setUrl(this.SERVER);
			this.setMethod("POST");
			this.setParser("json");
			this.setTimeout(this.TIMEOUT);
			this.setRequestData(message);
			this.addListener("statusError", this.Fail, this);
			this.addListener("success", this.Success, this);
			//don't send here, to give caller a chance to add listener
			//then caller issues a .send, this will send the message
			
		}
		
	}
});