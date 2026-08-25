qx.Class.define("qxDesktop.functions.scripts",
{
	extend : qxDesktop.Application,
	
	statics : 
	{
		qxDesktop_SCRIPTS : "http://192.168.10.30/scripts/scripts.php",
		qxDesktop_URL : "http://192.168.10.30/qxDesktop/source",
		P_KEY : 59,
		G_KEY : 19,
		REQUEST : null,
		PRI_KEY : null,//client's private key
		SERVER_KEY : null,//server's public key
		CLIENT_KEY: null,//client's public key - will be sent to server on login request
		LOGGED_IN: null, //if a login has been successful on this session
		DATA_BUFFER: null, //will hold data as it is being delivered from a buffer.
		
		getPublicKey : function() //call this function to set both keys
		{
			if (!qxDesktop.functions.scripts.PRI_KEY)
			{
				qxDesktop.functions.scripts.getPrivateKey();
			}
			//to get the public key we need a private key.
			var privateKey = parseInt(qx.util.Base64.decode(decodeURIComponent(qxDesktop.functions.scripts.PRI_KEY)));
			//now generate the public key
			var exponent = Math.pow(qxDesktop.functions.scripts.G_KEY,privateKey);
			var publicKey = exponent%qxDesktop.functions.scripts.P_KEY;
			qxDesktop.functions.scripts.CLIENT_KEY = publicKey;//convert to string
			return qxDesktop.functions.scripts.CLIENT_KEY; //requester should capture this and send it.
		},
		
		getPrivateKey : function()
		{
			var privateKey = Math.floor(Math.random()*10);
			if (privateKey < 1 || privateKey > 9) {
				privateKey = 5;
			}
			var returnVal = encodeURIComponent(qx.util.Base64.encode(""+privateKey)); //convert to string
			qxDesktop.functions.scripts.PRI_KEY = returnVal;
			return true;
		},
		
		getEncryption : function(string)
		{
			//check for values, if not return false
			if (!string || !qxDesktop.functions.scripts.PRI_KEY || !qxDesktop.functions.scripts.SERVER_KEY) {
				return parseInt(qx.util.Base64.decode(decodeURIComponent(qxDesktop.functions.scripts.PRI_KEY)));
			}
			var pubCode = qxDesktop.functions.scripts.SERVER_KEY;
			var priCode = parseInt(qx.util.Base64.decode(decodeURIComponent(qxDesktop.functions.scripts.PRI_KEY)));
			var exponent = Math.pow(pubCode,priCode);
			var secretKey = exponent%qxDesktop.functions.scripts.P_KEY;
			var encryptNumber = 0;
			var encryptedString = '';
			var manipulator = '+';	
			var i = 0;
			for (i=0;i<string.length;i++) {
				//loop through each letter of the string to convert it
				//now using MMF Encryption
				if (manipulator == '+') {
					encryptNumber = string.charCodeAt(i) + secretKey;
					manipulator = '-';
				} else {
					encryptNumber = string.charCodeAt(i) - secretKey;
					manipulator = '+';
				}
				encryptedString += encryptNumber+".";
			}
			//remove last . and return
			return qx.util.Base64.encode(encryptedString.substring(0,encryptedString.length-1));
		},
		
		getDecryption : function(string)
		{
			//check for values, if not return false
			if (!string || !qxDesktop.functions.scripts.PRI_KEY || !qxDesktop.functions.scripts.SERVER_KEY) {
				return false;
			}
			string = qx.util.Base64.decode(string);
			var pubCode = qxDesktop.functions.scripts.SERVER_KEY;
			var priCode = parseInt(qx.util.Base64.decode(decodeURIComponent(qxDesktop.functions.scripts.PRI_KEY)));
			var exponent = Math.pow(pubCode,priCode);
			var secretKey = exponent%qxDesktop.functions.scripts.P_KEY;
			var decryptChar = '';
			var decryptedString = '';
			var manipulator = '-';
			var splitString = string.split(".");
			var i = 0;
			for (i=0;i<splitString.length;i++) {
				//loop through each letter of the string to convert it
				//now using MMF Decryption
				if (manipulator == '+') {
					decryptChar = String.fromCharCode(parseInt(splitString[i]) + parseInt(secretKey));
					manipulator = '-';
				} else {
					decryptChar = String.fromCharCode(parseInt(splitString[i]) - parseInt(secretKey));
					manipulator = '+';
				}
				decryptedString += decryptChar;
			}
			//return decrypted string
			return decryptedString;			

		}
	}
});