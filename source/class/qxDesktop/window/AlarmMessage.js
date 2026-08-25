/**
 * AlarmMessage.js
 * Will display an alarm message to the users
 */
qx.Class.define("qxDesktop.window.AlarmMessage",
{
	extend : qx.ui.window.Window,

    construct : function(windowName, windowContent)
    {
		this.base(arguments, windowName, "resource/icon/16/actions/mail-mark-important.png");
		this.set({
			contentPadding: 0,
			zIndex:10
		});
		//build the content label:
		var label = new qx.ui.basic.Label().set({
			value: qx.util.Base64.decode(windowContent),
			rich : true,
			paddingLeft: 10,
			paddingRight: 10,
			paddingTop: 5,
			zIndex: 10
		});
		this.addListener("resize", function() {
			//resize the content to fit the window
			//label.setHeight(this.getHeight()-20);
			label.setWidth(this.getWidth()-20);
		}, this);
		// add the layout
		this.setLayout(new qx.ui.layout.Grow());
		
		
		//create container
		var content = new qx.ui.container.Composite(new qx.ui.layout.Flow()).set({
			allowShrinkY: false
		});
		this.add(content);

		//add the content into the window:
		content.add(label);
    }
});

/**remove these to see color code, but the below is an example of getting a window to have things available to it:
//second example
qx.Class.define("testApp.Application", {
	
	extend : qx.application.Standalone,
	
	members : {
		main : function() {
			this.base(arguments);
			this.doc = this.getRoot();
			alarm = new testApp.window.AlarmMessage();
			alarm.open();
		}
	}
});

qx.Class.define("testApp.functions.Alarm", {
	extend : qx.ui.window.Window,
	
	members : {
		Message : "Test Alarms",
		Title : "ALARM",
		
		resizeWindow : function() {
			this.label.setWidth(this.getWidth()-20);
			
		}
	}
});

qx.Class.define("testApp.window.AlarmMessage", {
	extend : testApp.functions.Alarm,
	members : {
		label : null,
	},
	
	construct : function() {
		this.base(arguments, this.Title, "resource/icon/16/actions/mail-mark-important.png");
		this.set({
			contentPadding: 0,
			zIndex:10
		});
		//build the content label:
		this.label = new qx.ui.basic.Label().set({
			value: this.Message,
			rich : true,
			paddingLeft: 10,
			paddingRight: 10,
			paddingTop: 5,
			zIndex: 10
		});
		this.addListener("resize", this.resizeWindow, this); //not sure if use of this. is correct here?
		// add the layout
		this.setLayout(new qx.ui.layout.Grow());
		
		
		//create container
		var content = new qx.ui.container.Composite(new qx.ui.layout.Flow()).set({
			allowShrinkY: false
		});
		this.add(content);

		//add the content into the window:
		content.add(this.label);
	}
});

*/