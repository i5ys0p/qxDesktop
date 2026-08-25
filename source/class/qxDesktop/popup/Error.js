/**
 * AlarmMessage.js
 * Will display an alarm message to the users
 */
qx.Class.define("qxDesktop.popup.Error",
{
	extend : qx.ui.window.Window,

    construct : function(Data) {
    	this.base(arguments);//, Number+": "+Error, "resource/icon/16/actions/mail-mark-important.png");
    	if (Data != undefined) {
	    	var Error = qx.util.Base64.decode(Data.Error);
	    	var Number = qx.util.Base64.decode(Data.Number);
	    	var Message = qx.util.Base64.decode(Data.Message);
	    	var Debug = qx.util.Base64.decode(Data.Debuginfo);
			this.set({
				icon: "resource/icon/16/actions/mail-mark-important.png",
				caption: Number+": "+Error,
				contentPadding: 0
			});
			//build the content label:
			var message = new qx.ui.basic.Label().set({
				value: Message,
				rich : true,
				paddingLeft: 10,
				paddingRight: 10,
				paddingTop: 5
			});
			var debug = new qx.ui.basic.Label().set({
				value: Debug,
				rich : true,
				paddingLeft: 10,
				paddingRight: 10,
				paddingTop: 5
			});
    	} else {
    		
    	}
		
		this.addListener("resize", function(message, debug) {
			//resize the content to fit the window
			
			//debug.setWidth(this.getWidth()-20);
			//message.setWidth(this.getWidth()-20);
		}, this);
		// add the layout
		var layout = new qx.ui.layout.Grid();
		layout.setColumnFlex(0, 1);
		layout.setColumnFlex(1, 1);
		this.setLayout(layout);
		
		
		//create message container
		var messageContent = new qx.ui.container.Composite(new qx.ui.layout.Grow()).set({
			allowShrinkY: false
		});
		//create debug container
		var debugContent = new qx.ui.container.Scroll().set({
			allowShrinkY: false
		});
		this.add(messageContent, {row: 0, column: 0});
		this.add(debugContent, {row: 1, column: 0});
		//add the content into the window:
		messageContent.add(message);
		debugContent.add(debug);
		
    }
});
