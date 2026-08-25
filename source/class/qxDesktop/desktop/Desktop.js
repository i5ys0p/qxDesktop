/**
 * qxDesktop.desktop.Desktop
 * The main desktop for the application.
 * This will listen to events from Header and will control opening windows and adding them to itself. And the footer task bar eventually.
 * 
 */

qx.Class.define("qxDesktop.desktop.Desktop", {
	extend : qxDesktop.desktop.Footer,
	
	events : {
		"openPass" : "qx.event.type.Data", //will be fired if project created and will send project information
		"openFail" : "qx.event.type.Data"  //will be fired if project failed to create so that parent can stop listening and try again.
	},

	construct : function() {
		this.base(arguments);
		
		var layout = new qx.ui.layout.Grid();
		layout.setColumnFlex(0,1);
		layout.setRowHeight(0,60);
		layout.setRowHeight(1,qx.bom.Viewport.getHeight()-90);
		layout.setRowHeight(2,30);

		this.setLayout(layout);
		
		this.WorkSpace = new qx.ui.window.Desktop();
		this.add(this.WorkSpace, {row:1, column:0});
		
		//FOOTER:
		this.getFooter();
		this.add(this.Footer, {row:2, column:0});
		//var t = setTimeout(function () { this.Footer.updateClock(t) }, 1000);

		
		//HEADER:
		this.getHeader();
		this.add(this.Header, {row:0, column:0});
		
		

		
		
		//listeners:
		//this.Header.addListener("openBugsPage", this.OpenBugsPage, this);
		//this.Header.addListener("openLoginPage", this.OpenLoginPage, this);
		//this.Header.addListener("openUserPage", this.OpenUserPage, this);
		//this.Header.addListener("openControlsPage", this.OpenControlsPage, this);
		
		//other listeners:
		//this.WorkSpace.addListener("windowAdded", this.AddWindow, this);
	},
	
	members : {
		
	}
});