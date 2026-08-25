/**
 * AdminDash is available only to logged in Administrator
 * Will be used to send invitation codes and set new users
 */

qx.Class.define("qxDesktop.window.Admin",
{
	extend : qx.ui.window.Window,

    construct : function()
    {
		this.base(arguments, "qxDesktop Project Portal >> Administrator Dashboard", "resource/icon/16/apps/utilities-keyring.png");
		
		this.setLayout(new qx.ui.layout.Grow());
		
		//set up the layouts
		var userLayout = new qx.ui.layout.Grid();
//		var myLayout = new qx.ui.layout.Grid();
//		var viewLayout = new qx.ui.layout.Grid();
//		var requestLayout = new qx.ui.layout.Grid();
//		var assignLayout = new qx.ui.layout.Grid();
		
    	//setup container to switch from reporting bugs to viewing bugs to my bugs to unassigned bugs to etc...
    	var container = new qx.ui.tabview.TabView();
    	
    	var userTab = new qx.ui.tabview.Page("Users", "resource/icon/16/extras/friends.png");
    	userTab.setLayout(userLayout);
    	userTab.add(new qx.ui.basic.Label("You must be logged in to report bugs..."), {row : 0, column : 0});
    	
/*    	var myTab = new qx.ui.tabview.Page("My Bugs", "resource/icon/16/extras/mantis_t.png");
    	myTab.setLayout(myLayout);
    	myTab.add(new qx.ui.basic.Label("You must be logged in to check bugs..."), {row : 0, column : 0});
    	//when logged in and has bugs:
*/    	/*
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
    	
/*    	var viewTab = new qx.ui.tabview.Page("View Bugs", "resource/icon/16/apps/utilities-log-viewer.png");
    	viewTab.setLayout(viewLayout);
    	viewTab.add(new qx.ui.basic.Label("You must be logged in to check bugs..."), {row : 0, column : 0});
    	
    	var requestTab = new qx.ui.tabview.Page("Request Features", "resource/icon/16/actions/bookmark-new.png");
    	requestTab.setLayout(requestLayout);
    	requestTab.add(new qx.ui.basic.Label("You must be logged in to request features..."), {row : 0, column : 0});
    	
    	var assignTab = new qx.ui.tabview.Page("Unassigned Bugs", "resource/icon/16/actions/mail-mark-important.png");
    	assignTab.setLayout(assignLayout);
    	assignTab.add(new qx.ui.basic.Label("You must be logged in to assign bugs..."), {row : 0, column : 0});
*/    	
    	
    	container.add(userTab);
//    	container.add(myTab);
//    	container.add(viewTab);
//    	container.add(requestTab);
//    	container.add(assignTab);
    	
    	this.add(container);
    }
});