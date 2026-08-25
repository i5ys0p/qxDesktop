/* ************************************************************************

   Copyright: 2025 i5ys0p

   License: MIT license

   Authors: Matt Cavins

************************************************************************ */

/**
 * This is the main application class of "qxDesktop"
 *
 * @asset(qxDesktop/*)
 */
qx.Class.define("qxDesktop.Application",
{
	extend : qx.application.Standalone,



	/*
	*****************************************************************************
		 MEMBERS
	*****************************************************************************
	*/

	members :
	{
		/**
		 * This method contains the initial application code and gets called
		 * during startup of the application
		 *
		 * @lint ignoreDeprecated(alert)
		 */
		Container: null,
		Layout: null,
		Desktop: null,
		Manager: null,
		doc: null,
		
		main()
		{
			// Call super class
			super.main();
			
			// Enable logging in debug variant
			if (qx.core.Environment.get("qx.debug"))
			{
				// support native logging capabilities, e.g. Firebug for Firefox
				qx.log.appender.Native;
				// support additional cross-browser console. Press F7 to toggle visibility
				qx.log.appender.Console;
			}

			/*
			-------------------------------------------------------------------------
				Below is your actual application code...
			-------------------------------------------------------------------------
			*/
			/*
			var win = new qx.ui.window.Window("First Window");
			win.setWidth(300);
			win.setHeight(200);
			win.setShowMinimize(false);
			
			this.getRoot().add(win, {left:20, top:20});
			win.open();
			*/
	 		this.doc = this.getRoot();
			//set ajax loader:
			//qxDesktop.constants.Main.ajaxLoader = new qx.ui.basic.Image("resource/qxDesktop/ajax-loader.gif");
			//qxDesktop.functions.history.Initialize();
			var Application = this.doc
			
			this.qxDesktopContainer = new qxDesktop.desktop.Desktop(Application);
			//this.qxDesktopContainer.BuildDesktop();
			//var t = setTimeout(function () { this.qxDesktopContainer.Footer.updateClock(t) }, 1000);
			
			this.doc.add(this.qxDesktopContainer);
			

			
		},
		
		finalize : function() {
			this.base(arguments);
			//super.main();
			//need to update Keys:
			var comms = new qxDesktop.AI();
			comms.addListener("Response", this.updateKeys, this);
			comms.updateKeys();
			this.doc.addListener("resize", function(){
				this.qxDesktopContainer.getLayout().setRowHeight(1,qx.bom.Viewport.getHeight()-106);
				this.qxDesktopContainer.Footer.setWidth(qx.bom.Viewport.getWidth());
				this.qxDesktopContainer.Header.setWidth(qx.bom.Viewport.getWidth());
			}, this);

		},
		
		updateKeys : function(e) {
			var response = e.getData();
			//check response:
			if (response.RESULT == "SUCCESS") {
				//key pairs are set, see if user is logged in:
				var comms = new qxDesktop.AI("users_LoginKeys", "loginUser");
				comms.addListener("Response", this.autoLogin, this);
				comms.send();
			}
		},
		
		autoLogin : function(data) {
			//log user in:
			var response = data.getData();
			if (response.RESULT == "LOGGED-IN") {
				this.qxDesktopContainer.setLoginButton(data);
			}
		}
	},//End of members
	
	destruct : function()
	{
		
	}
});
