/**
 * This now needs to be 3 columns but one small row. 
 * Column 1 - DashboardButton (use widgets like DailySchedule, Goto Project, etc. for each user to make their own view)
 * Column 2 - TaskBar - this should show windows that are attached to the window manager
 * Column 3 - Sitebuttons and Clock on far right.
 * UPDATE: Columns are not needed, this is made with a toolbar using parts to separate what used to be columns.
 */
qx.Class.define("qxDesktop.desktop.Footer", {
	extend : qxDesktop.desktop.Header,
	
	events : {
		//these are triggered by the buttons on the taskbar need to add system tray buttons:
		"openDashBoard" : "qx.event.type.Data", 
		"openWindow" : "qx.event.type.Data"
		
	},
	
	members : {
		Toolbar : null, 
		Dashboard : null,
		Taskbar : null,
		SystemTray : null,
		
		//application Menu
		masterMenuButton : null,
		masterMenuList : null,
		masterMenuItemAccessories : null,
		masterMenuItemDevelopment : null,
		masterMenuItemEngineering : null,
		masterMenuItemGames : null,
		masterMenuItemGraphics : null,
		masterMenuItemInternet : null,
		masterMenuItemMultimedia : null,
		masterMenuItemOffice : null,
		masterMenuItemCalculator : null,
		masterMenuItemSystem : null,
		masterMenuItemUtilities : null,
		
		
		getMasterMenu : function()
		{
			//build the button
			this.masterMenuButton = new qx.ui.toolbar.MenuButton(null, "resource/icon/16/apps/internet-download-manager.png");
			this.masterMenuButton.setShowArrow(false);
			
			//build the list and items
			this.masterMenuList = new qx.ui.menu.Menu;
			this.masterMenuItemAccessories = new qx.ui.menu.Button("Accessories", "resource/icon/22/categories/accessories.png");
			this.masterMenuItemDevelopment = new qx.ui.menu.Button("Development", "resource/icon/22/categories/development.png");
			//this.masterMenuItemEngineering = new qx.ui.menu.Button("Construction", "resource/icon/22/categories/engineering.png");
			//this.masterMenuItemGames = new qx.ui.menu.Button("Games", "resource/icon/22/categories/games.png");
			this.masterMenuItemGraphics = new qx.ui.menu.Button("Graphics", "resource/icon/22/categories/graphics.png");
			//this.masterMenuItemInternet = new qx.ui.menu.Button("Discord", "resource/icon/22/categories/internet.png");
			//this.masterMenuItemMultimedia = new qx.ui.menu.Button("Music and Videos", "resource/icon/22/categories/multimedia.png");
			//this.masterMenuItemOffice = new qx.ui.menu.Button("Office", "resource/icon/22/categories/office.png");
			this.masterMenuItemCalculator = new qx.ui.menu.Button("Calculator", "resource/icon/22/apps/utilities-calculator.png");
			this.masterMenuItemSystem = new qx.ui.menu.Button("Settings", "resource/icon/22/categories/system.png");
			this.masterMenuItemUtilities = new qx.ui.menu.Button("System Monitoring", "resource/icon/22/categories/utilities.png");
			
			//add each of the items to the list
			this.masterMenuList.add(this.masterMenuItemAccessories);
			this.masterMenuList.add(this.masterMenuItemDevelopment);
			//this.masterMenuList.add(this.masterMenuItemEngineering);
			//this.masterMenuList.add(this.masterMenuItemGames);
			this.masterMenuList.add(this.masterMenuItemGraphics);
			//this.masterMenuList.add(this.masterMenuItemInternet);
			//this.masterMenuList.add(this.masterMenuItemMultimedia);
			//this.masterMenuList.add(this.masterMenuItemOffice);
			this.masterMenuList.add(this.masterMenuItemCalculator);
			this.masterMenuList.add(this.masterMenuItemSystem);
			this.masterMenuList.add(this.masterMenuItemUtilities);
			
			//test making launcher
			//this.masterMenuItemInternet.addListener("execute", this.openWindow, this);
			//this.masterMenuItemGames.addListener("execute", this.openWindow, this);
			this.masterMenuItemCalculator.addListener("execute", this.openWindow, this);
			
			//add the list to the button
			this.masterMenuButton.setMenu(this.masterMenuList);
			
			
		},
		
		/** 
		 * Every window that is added gets an associated taskbar button which can toggle 
		 * it between minimized and maximized. 
		 */ 
		
		updateClock: function(t) {
			var label = new qx.ui.basic.Label;
			var Time = new Date();
			var Clock = "" + Time.getHours() + ":" + Time.getMinutes();
			label.setValue(Clock);
			this.SystemTray.removeAll();
			this.SystemTray.add(label);
			t = setTimeout(function () { this.updateClock(t) }, 1000);
		},

		getFooter : function()
		{
			var layout = new qx.ui.layout.Grid();
			layout.setRowFlex(0, 1);
			layout.setColumnFlex(0, 1);
			this.Footer = new qx.ui.container.Composite;
			this.Footer.setLayout(layout);
			this.Footer.setWidth(qx.bom.Viewport.getWidth());
			this.Footer.setHeight(30);
			
			//build the footer toolbar and it's parts
			this.ToolBar = new qx.ui.toolbar.ToolBar;
			this.Dashboard = new qx.ui.toolbar.Part;
			this.Taskbar = new qx.ui.toolbar.Part;
			this.SystemTray = new qx.ui.toolbar.Part;
			
			//build the pieces for each part
			this.getMasterMenu(); //builds the master menu
			var label = new qx.ui.basic.Label;
			var Time = new Date();
			var Clock = "" + Time.getHours() + ":" + Time.getMinutes();
			label.setValue(Clock);
			//add the pieces to the parts
			this.Dashboard.add(this.masterMenuButton);
			this.SystemTray.add(label);
			//add the parts to the toolbar
			this.ToolBar.add(this.Dashboard);
			this.ToolBar.add(this.Taskbar);
			this.ToolBar.addSpacer();
			//this.ToolBar.add(this.SystemTray);
			
			this.Footer.add(this.ToolBar, {row:0, column:0});
			
			
			//TODO: Figure out how to get this clock data to update on the toolbar
			//var t = setTimeout(function () { this.updateClock(t) }, 1000);
	/*		
			
			
			this.menubar = new qx.ui.menubar.MenuBar;
			this.add(this.menubar, {row: 0, column: 0});
			
			this.menubar.addSpacer();
			
			var button;
			
			//add Desktop Button
			button = new qx.ui.menubar.Button(null, "resource/icon/16/devices/display.png");
			button.setToolTipText("Desktop Version");
			//add listener for Desktop Version Button
			button.addListener("execute", function()
			{
				
				
			});
			this.menubar.add(button);
			
			//add Mobile Button
			button = new qx.ui.menubar.Button(null, "resource/icon/16/devices/phone.png");
			button.setToolTipText("Mobile Version");
			//add listener for Mobile Version Button
			button.addListener("execute", function()
			{
				qx.bom.Cookie.set("AppI", "Mobile");
				window.location.reload();
			});
			this.menubar.add(button);
			
			//Get year for copyright
			var year = new Date().getYear()+1900;
			var copyright = new qx.ui.menubar.Button(null, "resource/icon/16/extras/copyright.png");
			copyright.setToolTipText("&copy; "+year+" System Solutions of KY");
			copyright.addListener("execute", function()
			{
				
			});
			
			var terms = new qx.ui.menubar.Button(null, "resource/icon/16/status/dialog-information.png");
			terms.setToolTipText("Terms, Conditions and Licensing");
			terms.addListener("execute", function()
			{
				var termsWindow = new qxDesktop.window.Text("Terms, Conditions and Licensing", qxDesktop.constants.Main.qxDesktop_TANDC);
				termsWindow.open();
				termsWindow.moveTo(0,76);
				termsWindow.setWidth(qx.bom.Viewport.getWidth());
				termsWindow.setHeight(qx.bom.Viewport.getHeight()-106);
			});
			
			this.menubar.add(terms);
			this.menubar.add(copyright);
			//TODO: Add Clock and Calendar
*/		}
	}
});