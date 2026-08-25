qx.Class.define("qxDesktop.pages.Bugs.Window",
{
	extend : qxDesktop.pages.Bugs.Members,

    construct : function()
    {
		this.base(arguments, "Bugs and Feature Tracker", "resource/icon/16/extras/mantis_t.png");
		
		this.setLayout(new qx.ui.layout.Grow());
		
		//set up the layouts
		var reportLayout = new qx.ui.layout.Grid();
		var myLayout = new qx.ui.layout.Grid();
		var viewLayout = new qx.ui.layout.Grid();
		var requestLayout = new qx.ui.layout.Grid();
		var assignLayout = new qx.ui.layout.Grid();
		
    	//setup container to switch from reporting bugs to viewing bugs to my bugs to unassigned bugs to etc...
    	var container = new qx.ui.tabview.TabView();
    	
    	var reportTab = new qx.ui.tabview.Page("Report Bugs", "resource/icon/16/actions/appointment-new.png");
    	reportTab.setLayout(reportLayout);
    	
    	//when logged in show a search option and demand they search for the bug first
    	/*
    	 * 
    	 */
    	
    	var myTab = new qx.ui.tabview.Page("My Bugs", "resource/icon/16/extras/mantis_t.png");
    	myTab.setLayout(myLayout);
    	
    	//when logged in and has bugs:
    	/*
    	 * 4 Columns, 9 Rows                       ON Regular View Add Assign Column at top 2 rows
    	 * Row 1 : | ID |   NAME   | CREATED BY | ASSIGNED TO |
    	 * Row 2 : | 01 | Bug Name | User Name  |  User Name  |
    	 * Row 3 : | NOTES:                                   |
    	 * Row 4 : | -------SCROLL BOX --------               |
    	 * Row 5 : | -------SCROLL BOX ---------              |
    	 * Row 6 : | ---------------SCROLL BOX--------------- |
    	 * Row 7 : | ----------LIKE THIS ^ ------------------ |
    	 * Row 8 : | -LAST ROW OF SCROLL BOX --               |
    	 * Row 9 : |STATUS: 1234|UPDATE BTN|TYPE: BUG|ADD NOTE|
    	 * Add 9 more rows for each Bug to be listed and scroll them all.
    	 * Update BTN updates the status and ADD NOTE Adds a Note
    	 * Maybe Add Row above and below for spacing,
    	 * Maybe Add Dates
    	 * Notes SCroll Box:
    	 * Date, Author, Note..........
    	 * ...................Read More
    	 * two lines max per note with read more link.
    	 * Clicking read more opens Full Note in popup like window that darkens out the background
    	 * Click anywhere closes the popup
    	 */
    	
    	var viewTab = new qx.ui.tabview.Page("View Bugs", "resource/icon/16/apps/utilities-log-viewer.png");
    	viewTab.setLayout(viewLayout);
    	
    	
    	var requestTab = new qx.ui.tabview.Page("Request Features", "resource/icon/16/actions/bookmark-new.png");
    	requestTab.setLayout(requestLayout);
    	
    	
    	var assignTab = new qx.ui.tabview.Page("Unassigned Bugs", "resource/icon/16/actions/mail-mark-important.png");
    	assignTab.setLayout(assignLayout);
    	
    	
    	//Check for user logged in:
    	if (qxDesktop.constants.User.loggedIn) {
    		
    	} else {
    		reportTab.add(new qx.ui.basic.Label("You must be logged in to report bugs..."), {row : 0, column : 0});
    		myTab.add(new qx.ui.basic.Label("You must be logged in to check bugs..."), {row : 0, column : 0});
    		viewTab.add(new qx.ui.basic.Label("You must be logged in to check bugs..."), {row : 0, column : 0});
    		requestTab.add(new qx.ui.basic.Label("You must be logged in to request features..."), {row : 0, column : 0});
    		assignTab.add(new qx.ui.basic.Label("You must be logged in to assign bugs..."), {row : 0, column : 0});
    		
    	}
    	
    	
    	container.add(reportTab);
    	container.add(myTab);
    	container.add(viewTab);
    	container.add(requestTab);
    	container.add(assignTab);
    	//qxDesktop.Application.footer.attachWindow(this);
    	this.add(container);
    	//qxDesktop.Application.qxDesktopContainer.addWindow(this);
    	this.setHeight(550);
    	
    }
});