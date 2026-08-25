qx.Class.define("qxDesktop.popup.Login", {
	extend : qx.ui.window.Window,
	
	events : {
		"setLoginButton" : "qx.event.type.Data"
	},
	
	members : {
		/**
		 * Version Information:
		 */
		Version : "23.02",
		Build : "0014",
		BuildVersion : null,
		getBuildVersion : function() {
			this.BuildVersion = new qx.ui.basic.Label("qxDesktop.popup.Login "+this.Version + " Build " + this.Build);
		},
		
		
		__effect : null,
		__container : null,
		__okButton : null,
		__pwButton : null,
		
		/**
		 * createSocket
		 * prepares echo message to Server to test comms.
		 * 
		 */
		createSocket : function()
		{
			
			var comms = new qxDesktop.AI("users_LoginKeys", "loginEcho");
			comms.addListener("Response", this.testSocket, this);
			comms.send();

		},
		
		/**
		 * testSocket
		 * tests the data from the Server
		 */
		testSocket : function(data) {
			//get the response:
			var response = data.getData();
			
			//check the response:
			if (response.RESULT == qxDesktop.functions.scripts.CLIENT_KEY) {
				//keys are good: 
				this.showLoginForm();
			} else {
				//need to update Keys:
				var updateKeys = function(e) {
					var response = e.getData();
					//check response:
					if (response.RESULT == "SUCCESS") {
						this.showLoginForm();
					} else {
						this.remove(qxDesktop.constants.Main.ajaxLoader);
						this.add(this.__failLabel, {row: 1, column: 0, colSpan: 2, rowSpan: 4});
						this.setIcon("resource/icon/22/actions/process-stop.png");
						this.setCaption("ERROR!");
					}
				}
				var comms = new qxDesktop.AI();
				comms.addListener("Response", updateKeys, this);
				comms.updateKeys();
			}
				
		},
		
		/**
		 * 
		 */
		showLoginForm : function () {
			
			this.add(this.__username.set({
				allowShrinkX: false,
				paddingTop: 3
			}), {row: 1, column : 0, colSpan: 2});
			
			this.add(this.__password.set({
				allowShrinkX: false,
				paddingTop: 3
			}), {row: 2, column : 0, colSpan: 2});
			
			this.add(this.__button1, {row : 4, column : 0, colSpan : 2});
			
			this.add(this.__button2, {row : 5, column : 0, colSpan : 2});
			
			this.add(this.__checkbox, {row : 3, column : 0, colSpan: 2});
			//change caption and icon:
			this.setIcon("resource/icon/22/actions/document-send.png");
			this.setCaption("Login");
			
			this.remove(qxDesktop.constants.Main.ajaxLoader);
		},
		
		/**
		 * checkInput
		 * verifies form data and sends message
		 */
		checkInput : function()
		{
			//get values from boxes
			var username = this.__username.getValue();
			var password = this.__password.getValue();
			var remember = this.__checkbox.getValue();
			if (!username || !password) {
				//this.__loginFail.start();
				this.remove(this.__username);
				
				this.remove(this.__password);
				
				this.remove(this.__button1);
				
				this.remove(this.__button2);
				
				this.remove(this.__checkbox);
				this.__failLabel.setValue('<b style="color:red;">WARNING!!</b><br />Username and Password Required.<br />Close Window and Try Again.');
				this.add(this.__failLabel, {row: 1, column: 0, colSpan: 2, rowSpan: 4});
				this.setIcon("resource/icon/22/actions/process-stop.png");
				this.setCaption("ERROR!");
			}
			//prepare the query to the server.
			//should look like this
			//{"MSG":"userLogin", "pubKey":"clientsEncodedPubKey", "username":"encryptedUserName", "password":"encryptedPassword", "remember":"true or false"}
			var data = '{"username":"'+username+'", "password":"'+password+'", "remember":"'+remember+'"}';
			var comms = new qxDesktop.AI("users_LoginKeys", "loginUser", data, true);
			comms.addListener("Response", this.loginResponse, this);
			comms.send();
		},
		
		loginFailed : function()
		{
			this.setIcon("resource/icon/22/actions/edit-delete.png");
			this.setCaption("Login Failed");
		},
		
		loginResponse : function(data)
		{
			
			var response = data.getData();
			if (response.RESULT == "LOGGED-IN") {
				//TODO Set widget length to keep long display names from pushing this off screen
				this.fireDataEvent("setLoginButton", response);
				this.close();
			} else {
				this.fireDataEvent("setLoginButton", "Login");
				//TODO: set listener on this ^ button to open login window in case it has been changed
				this.remove(this.__username);
				
				this.remove(this.__password);
				
				this.remove(this.__button1);
				
				this.remove(this.__button2);
				
				this.remove(this.__checkbox);
				this.__failLabel.setValue('<b style="color:red;">WARNING!!</b><br />Username or Password Incorrect.<br />Close Window and Try Again.');
				this.add(this.__failLabel, {row: 1, column: 0, colSpan: 2, rowSpan: 4});
				this.setIcon("resource/icon/22/actions/process-stop.png");
				this.setCaption("ERROR!");
			}
			
		},
		
		sendPublicKey : function(e) {
			
		},
		
		
		KEYSENDFailed : function ()
		{
			this.KEYSEND.removeListener("success", this.KEYSENDReceived, this);
			this.add(this.__failLabel, {row: 1, column: 0, colSpan: 2, rowSpan: 4});
			this.setIcon("resource/icon/22/actions/process-stop.png");
			this.setCaption("ERROR!");
		}
		
	},
	
	construct : function()
	{
		this.base(arguments, "Login");
		/* Container layout */
		var layout = new qx.ui.layout.Grid();
		layout.setRowFlex(0, 1);
		layout.setRowFlex(1, 1);
		layout.setRowFlex(2, 1);
		layout.setRowFlex(3, 1);
		layout.setRowFlex(4, 1);
		layout.setRowFlex(5, 1);
    	layout.setColumnFlex(0, 1);
    	this.setLayout(layout);
		this.setIcon("resource/icon/16/apps/utilities-keyring.png");

		//add the ajax, it will be used to show during server comms
		this.add(qxDesktop.constants.Main.ajaxLoader, {row : 0, column : 1});
		
		/* Failed Note */
		this.__failLabel = new qx.ui.basic.Label().set({
    		value: '<b style="color:red;">WARNING!!</b><br />Failed to Communicate with Server.<br />Close Window and Try Again.',
    		rich : true,
			width: 190
    	});
		
		/* Text fields */
		this.__username = new qx.ui.form.TextField();
		this.__password = new qx.ui.form.PasswordField();
		this.__username.setPlaceholder("Username");
		this.__password.setPlaceholder("Password");
		
		
		/* Button */
		this.__button1 =  new qx.ui.form.Button("Login");
		
		/* Button */
		this.__button2 =  new qx.ui.form.Button("Forgot Password");
		
		/* Check Box */
		this.__checkbox = new qx.ui.form.CheckBox("Remember Me");
		this.__checkbox.setAllowStretchX(false);
		
		/* Check input on click */
		this.__button1.addListener("execute", this.checkInput, this);
		
		/* Prepare effect as soon as the container is ready */
		this.addListener("appear", this.createSocket, this);
	}
});

/*

Code for the animation finish trigger:
function Rotate(el, d)
{
  if (!d)
  {
    d = 1000;
  }
  var animation = {};
    animation["duration"] = d;
    animation["keep"] = 100;
    animation["keyFrames"] = {
      0: {rotate: "0deg"},
      100: {rotate: "360deg"}
    };
    
    return qx.bom.element.Animation.animate(el, animation);
}

var doc = this.getRoot();

var layout = new qx.ui.layout.Grid();

var button1 = new qx.ui.form.Button("Rotate Window");

var win = new qx.ui.window.Window("Animated Window");
win.setLayout(layout);
win.setWidth(300);
win.setHeight(200);
win.setShowMinimize(false);

win.add(button1, {row:0, column:0});

doc.add(win, {left:20, top:20});

win.open();
var handle = null;

button1.addListener("execute", function(e) {
  button1.setLabel("-");
  handle = Rotate(win.getContentElement().getDomElement());
  handle.addListener("end", function(){
    button1.setLabel("End Rotation");
  },this);
  
},this);

//on rotate finish do this or anything just so I can see the event on duration complete
//button1.setCaption("Rotate Again");

*/