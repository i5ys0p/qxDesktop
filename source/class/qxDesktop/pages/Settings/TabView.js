/**
 * qxDesktop.pages.Settings.TabView
 * This tabview.TabView is built to be used by Settings Window to add tabs for the current user.
 * It will be the container for the Window and will check user level.
 * 
 * 
 * !!!!!!
 * This is a template, you should be making tabs from objects in your page folder
 * example var FirstTab = new qxDesktop.pages.Settings.Project.
 */

qx.Class.define("qxDesktop.pages.Settings.TabView",
{
	extend : qx.ui.tabview.TabView,
	
	members :
	{
		Version : "1.7",
		Build : "0401",
		getBuildVersion : function()
		{
			return this.Version + "," + this.Build;
		}
		
	},

    construct : function()
    {
		this.base(arguments);
		//this line not needed if there aren't multiple options for it.
		var TabsToLoad = qxDesktop.window.Settings.TabsToLoad;
		switch (TabsToLoad) {
			case "Global":
				//add global tabs:
				//add tabs for minimum level
				if (qxDesktop.constants.User.level > 10) {	
			    	//create the tabs
					var FirstTab = new qx.ui.tabview.Page("First Tab", "resource/icon/16/mimetypes/office-document.png");
					var FirstTabLayout = new qx.ui.layout.Grow();
					FirstTab.setLayout(FirstTabLayout);
						//items for this tab:
						var FirstLabel = new qx.ui.basic.Label("Test");
						FirstTab.add(FirstLabel);				
					//add the tab
					this.add(FirstTab);
				}
				
				//add tabs for another level
				if (qxDesktop.constants.User.level > 50) {
					var SecondTab = new qx.ui.tabview.Page("Second Tab", "resource/icon/16/mimetypes/office-calendar.png");
					var SecondTabLayout = new qx.ui.layout.Grow();
					SecondTab.setLayout(SecondTabLayout);
						//items for this tab:
						var SecondLabel = new qx.ui.basic.Label("Test");
						SecondTab.add(SecondLabel);
					//add the tab
					this.add(SecondTab);
				}
				
				//add tabs for future level
					//Future Tabs
						//Future Items for Future Tabs
			break;
			case "Project":
				//add global tabs:
				//add tabs for minimum level
				if (qxDesktop.constants.User.level > 10) {	
			    	//create the tabs
					var FirstTab = new qx.ui.tabview.Page("First Tab", "resource/icon/16/mimetypes/office-document.png");
					var FirstTabLayout = new qx.ui.layout.Grow();
					FirstTab.setLayout(FirstTabLayout);
						//items for this tab:
						var FirstLabel = new qx.ui.basic.Label("Test");
						FirstTab.add(FirstLabel);				
					//add the tab
					this.add(FirstTab);
				}
				
				//add tabs for another level
				if (qxDesktop.constants.User.level > 50) {
					var SecondTab = new qx.ui.tabview.Page("Second Tab", "resource/icon/16/mimetypes/office-calendar.png");
					var SecondTabLayout = new qx.ui.layout.Grow();
					SecondTab.setLayout(SecondTabLayout);
						//items for this tab:
						var SecondLabel = new qx.ui.basic.Label("Test");
						SecondTab.add(SecondLabel);
					//add the tab
					this.add(SecondTab);
				}
				
				//add tabs for future level
					//Future Tabs
						//Future Items for Future Tabs
			break;
			default: //NotLoggedIn Version
				//create the tabs
				var FirstTab = new qx.ui.tabview.Page("First Tab", "resource/icon/16/mimetypes/office-document.png");
				var FirstTabLayout = new qx.ui.layout.Grow();
				FirstTab.setLayout(FirstTabLayout);
					//items for this tab:
					var FirstLabel = new qx.ui.basic.Label("Test");
					FirstTab.add(FirstLabel);
				//add tabs to view
				this.add(FirstTab);
				
				var SecondTab = new qx.ui.tabview.Page("Second Tab", "resource/icon/16/mimetypes/office-calendar.png");
				var SecondTabLayout = new qx.ui.layout.Grow();
				SecondTab.setLayout(SecondTabLayout);
					//items for this tab:
					var SecondLabel = new qx.ui.basic.Label("Test");
					SecondTab.add(SecondLabel);
				//add tabs to view
				this.add(SecondTab);
				
					
				//Future Tabs
					//Future Items for Future Tabs
				//add future tabs to view
			//END DEFAULT
		}
		//use this to get these tabs:
		//set .TabsToLoad to something like "Project"
		//var AllMyTabs = new qxDesktop.pages.Settings.TabView();
		//this.add(AllMyTabs);

    }
});