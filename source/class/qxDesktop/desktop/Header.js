/**
 * This will have events which will tie in to all of the buttons. Header will have to fire these events when buttons are clicked.
 * This way the events can be read by other parties.
 * 
 * CODE FOR NOTIFICATIONS:
 * //add badges as needed
			//create the badges
			this.mailBadge = new qx.ui.popup.Popup(new qx.ui.layout.Canvas()).set({
				backgroundColor: "green",
				autoHide: false,
				zIndex: 5,
				offsetTop: this.badgeOffsetTop,
				offsetLeft: this.badgeOffsetLeft,
				opacity: 0.5,
				//shadow: "shadow-window",
				textColor: "white"
			});
			this.mailBadge.placeToWidget(this.mailButton.getChildrenContainer(), true);
			//add number of notifications
			this.mailBadge.add(new qx.ui.basic.Atom("20"));
			//check for connection to the server
				this.mailBadge.show();
			//animations for notifications
			this.mailAnimate = new qx.fx.effect.combination.Shake(qxDesktop.header.Sitebar.mailButton.getContainerElement().getDomElement());
				this.mailAnimate.set({
					direction : qxDesktop.header.Sitebar.direction,
					distance : qxDesktop.header.Sitebar.distance,
					duration: qxDesktop.header.Sitebar.duration
				});
 */

qx.Class.define("qxDesktop.desktop.Header", {
	extend : qxDesktop.functions.Desktop,
	
	members : {
		
		
		banner : null,
		sitebar : null,
		menubar : null,
		
		//menubar pieces
		homeMenu: null,
		terminalMenu: null,
		dataMenu: null,
		calendarMenu: null,
		wikiMenu: null,
		bugsMenu: null,
		knowMenu: null,
		sftpMenu: null,
		helpMenu: null,
		gameMenu: null,
		
		//sitebar pieces
		//parts for sitebar
		navnotifyPart : null,
		searchyPart : null,
		WebBrowserPart : null,
		userPart : null,
		loginPart : null,
		
		//navigation buttons
		backButton : null,
		forwardButton : null,
		
		//notification buttons
		mailButton : null,
		//possibly add more buttons in the future, just not these:
		friendsButton : null,
		groupsButton : null,
		blogsButton : null,
		forumsButton : null,
		replyButton : null,
		commentButton : null,
		
		//searchy buttons
		searchText : null,
		searchItems : null,
		searchButton : null,
		
		//search items:
		searchItemsMenu : null,
		
		mechanicalCheck : null,
		controlsCheck : null,
		projectCheck : null,
		wikiCheck : null,
		kbCheck : null,
		helpCheck : null,
		bugCheck : null,
		siteCheck : null,
		
		//web browser button
		IntranetButton : null,
		
		//add user buttons
		userButton : null,
		signupButton : null,
		
		//add login logout button
		loginButton : null,
		logoutButton : null,
		
		//notification badges
		badgeOffsetTop : -35,
		badgeOffsetLeft : 18,
		mailBadge : null,
		friendsBadge : null,
		groupsBadge : null,
		blogsBadge : null,
		forumsBadge : null,
		replyBadge : null,
		commentBadge : null,
		
		direction : "vertical",
		distance : 10,
		duration : 0.5,
		
		//build backHistory
		getBackMenu : function()
		{
/*			if (qxDesktop.functions.history.getBack()) {
				var menu = new qx.ui.menu.Menu;
				var x;
				var button = new qx.ui.menu.Button();
				for (x in qxDesktop.functions.history.Back) {
					var splitBack = x.split(":");
					button = new qx.ui.menu.Button(splitBack[1]);
					button.addListener("execute", qxDesktop.header.commands.backButton);
					menu.add(button);
				}
				
				return null;//menu;
			} else {
				return null;
			}
*/			return null;
		},
		
		//build forwardHistory
		getForwardMenu : function()
		{
			if (qxDesktop.functions.history.getForward()) {
				var menu = new qx.ui.menu.Menu;
				var x;
				var button = new qx.ui.menu.Button();
				for (x in qxDesktop.functions.history.Forward) {
					var splitBack = x.split(":");
					button = new qx.ui.menu.Button(splitBack[1]);
					//button.addListener("execute", qxDesktop.header.commands.ForwardButton);
					menu.add(button);
				}
				
				return menu;
			} else {
				return false;
			}
		},
		
		getSearchItems : function()
		{
			//TODO: Check Login
			this.searchItemsMenu = new qx.ui.menu.Menu;
			
			//this.mechanicalCheck = new qx.ui.menu.CheckBox("Mechanical");
			//this.controlsCheck = new qx.ui.menu.CheckBox("Controls");
			//this.projectCheck = new qx.ui.menu.CheckBox("Project");
			this.wikiCheck = new qx.ui.menu.CheckBox("Wiki");
			this.kbCheck = new qx.ui.menu.CheckBox("Knowledge Base");
			this.helpCheck = new qx.ui.menu.CheckBox("Help");
			this.bugCheck = new qx.ui.menu.CheckBox("Bugs");
			this.siteCheck = new qx.ui.menu.CheckBox("Entire Site");
			
//			this.siteCheck.addListener("changeValue", function(e)
//			{
//				qxDesktop.header.commands.siteCheck = e.getData();
//			});

			
			//this.searchItemsMenu.add(this.mechanicalCheck);
			//this.searchItemsMenu.add(this.controlsCheck);
			//this.searchItemsMenu.add(this.projectCheck);
			this.searchItemsMenu.add(this.wikiCheck);
			this.searchItemsMenu.add(this.kbCheck);
			this.searchItemsMenu.add(this.helpCheck);
			this.searchItemsMenu.add(this.bugCheck);
			this.searchItemsMenu.add(this.siteCheck);
		},
		
	//main function:
		getHeader : function () {
			var layout = new qx.ui.layout.Grid();
			layout.setColumnFlex(1,2);
			this.Header = new qx.ui.container.Composite;
			this.Header.setLayout(layout);
			this.Header.setWidth(qx.bom.Viewport.getWidth());
			this.Header.setHeight(76);
			
			//banner:
			this.banner = new qx.ui.basic.Image("resource/qxDesktop/banner.svg");
			this.banner.setBackgroundColor("white");
			this.banner.setAlignX("left");
			this.banner.setAllowShrinkX(true);
			this.banner.setAllowShrinkY(true);
			this.banner.setMaxHeight(60);
			
			//sitebar:
			this.sitebar = new qx.ui.toolbar.ToolBar;
			
			//create the sitebar adders:
			this.navnotifyPart = new qx.ui.toolbar.Part;
			this.searchPart = new qx.ui.toolbar.Part;
			this.WebBrowserPart = new qx.ui.toolbar.Part;
			this.userPart = new qx.ui.toolbar.Part;
			this.loginPart = new qx.ui.toolbar.Part;
			
			//create the buttons
			//navigation buttons
			this.backButton = new qx.ui.toolbar.SplitButton(null, "resource/icon/22/actions/go-previous.png", this.getBackMenu());
			this.backButton.setToolTipText("Previously visited page");
			this.forwardButton = new qx.ui.toolbar.SplitButton(null, "resource/icon/22/actions/go-next.png");//, this.getForwardMenu(), qxDesktop.header.commands.ForwardButton);
			this.forwardButton.setToolTipText("Previously visited page");
			//initialize navigation buttons off
			this.backButton.setEnabled(false);
			this.forwardButton.setEnabled(false);
			//notification buttons
			this.mailButton = new qx.ui.toolbar.Button(null, "resource/icon/22/actions/mail-mark-unread.png");//, qxDesktop.header.commands.MailButton);
			this.mailButton.setToolTipText("qxDesktop eMail Application");
/*			this.friendsButton = new qx.ui.toolbar.Button(null, "resource/icon/22/extras/friends.png", qxDesktop.header.commands.FriendsButton);
			this.friendsButton.setToolTipText("Friends: Requests Managment");
			this.groupsButton = new qx.ui.toolbar.Button(null, "resource/icon/22/extras/Groups.png", qxDesktop.header.commands.GroupsButton);
			this.groupsButton.setToolTipText("Groups: Update and Requests Managment");
			this.blogsButton = new qx.ui.toolbar.Button(null, "resource/icon/22/extras/blog.png", qxDesktop.header.commands.BlogsButton);
			this.blogsButton.setToolTipText("Blogs: Newest, Most Popular and Friends Viewer");
			this.forumsButton = new qx.ui.toolbar.Button(null, "resource/icon/22/extras/forum.png", qxDesktop.header.commands.ForumsButton);
			this.forumsButton.setToolTipText("Forums: Newest, Most Popular and Subscription Viewer");
			this.replyButton = new qx.ui.toolbar.Button(null, "resource/icon/22/extras/comment-reply.png", qxDesktop.header.commands.ReplyButton);
			this.replyButton.setToolTipText("Most Recent Comment Updates for threads you subscribe to");
			this.commentButton = new qx.ui.toolbar.Button(null, "resource/icon/22/extras/comment.png", qxDesktop.header.commands.CommentButton);
			this.commentButton.setToolTipText("Most Recent Comment Updates for threads you created");
*/			//searchy items
			this.searchText = new qx.ui.form.TextField();
			this.searchText.setToolTipText("Search Keywords from multiple or individual locations");
			this.searchText.setAlignY("middle");
			this.searchText.setPlaceholder("Search...");
			this.searchText.addListener("changeValue", function(e) {
				this.searchButton.setEnabled(true);
				//make query for autocomplete answers
				//qxDesktop.header.commands.searchyText(e.getData());
			}, this);
			this.searchItem = new qx.ui.toolbar.MenuButton("Items");
			this.searchItem.setToolTipText("Choose the locations for the Search Query");
			this.getSearchItems();
			this.searchItem.setMenu(this.searchItemsMenu);
			this.searchButton = new qx.ui.toolbar.Button("Search", "resource/icon/22/extras/search.png");//, qxDesktop.header.commands.SearchyButton);
			this.searchButton.setToolTipText("Execute the Search Query");
			//disable search by default, enable once data is entered for the search
			this.searchButton.setEnabled(false);
			//web browser
			this.IntranetButton = new qx.ui.toolbar.Button(null, "resource/icon/22/apps/office-web.png");//, qxDesktop.header.commands.WebBrowserButton);
			this.IntranetButton.setToolTipText("Launch qxDesktop Intranet Browser");
			//user items
			this.settingsButton = new qx.ui.toolbar.Button(null, "resource/icon/22/mimetypes/executable.png");//, qxDesktop.header.commands.UserButton);
			this.settingsButton.setToolTipText("Settings");
			this.signupButton = new qx.ui.toolbar.MenuButton("Create Account", "resource/icon/22/actions/address-book-new.png");//, qxDesktop.header.commands.SignupButton);
			//login items
			this.loginButton = new qx.ui.toolbar.MenuButton("Login");
			this.logoutButton = new qx.ui.toolbar.MenuButton("Logout");
			
			//create the badges
			this.mailBadge = new qx.ui.popup.Popup(new qx.ui.layout.Canvas()).set({
				backgroundColor: "green",
				autoHide: false,
				zIndex: 5,
				offsetTop: this.badgeOffsetTop,
				offsetLeft: this.badgeOffsetLeft,
				opacity: 0.5,
				//shadow: "shadow-window",
				textColor: "white"
			});

			//add the buttons to the parts
			this.navnotifyPart.add(this.backButton);
			this.navnotifyPart.add(this.forwardButton);
			this.navnotifyPart.add(this.mailButton);
			this.searchPart.add(this.searchText);
			this.searchPart.add(this.searchItem);
			this.searchPart.add(this.searchButton);
			this.WebBrowserPart.add(this.IntranetButton);
			this.userPart.add(this.signupButton);
			this.userPart.add(this.settingsButton);
			this.loginPart.add(this.loginButton);
			//add the parts
			this.sitebar.add(this.navnotifyPart);
			this.sitebar.add(this.searchPart);
			this.sitebar.addSpacer();
			this.sitebar.add(this.WebBrowserPart);
			this.sitebar.add(this.userPart);
			this.sitebar.add(this.loginPart);
			
			//menubar:
			this.menubar = new qx.ui.menubar.MenuBar;
			
			//Buttons
			this.homeMenu = new qx.ui.menubar.Button("HOME", "resource/icon/16/actions/go-home.png");
			this.profileMenu = new qx.ui.menubar.Button("PROFILE", "resource/icon/16/apps/utilities-keyring.png");
			this.officeMenu = new qx.ui.menubar.Button("OFFICE", "resource/icon/16/apps/office-spreadsheet.png");
			this.gameMenu = new qx.ui.menubar.Button("GAMES", "resource/icon/16/categories/games.png");
			this.mediaMenu = new qx.ui.menubar.Button("MEDIA", "resource/icon/16/categories/multimedia.png");
			this.forumMenu = new qx.ui.menubar.Button("FORUM", "resource/icon/16/apps/internet-blog.png");
			this.bugsMenu = new qx.ui.menubar.Button("BUGS", "resource/icon/16/extras/mantis_t.png");
			this.wikiMenu = new qx.ui.menubar.Button("WIKI", "resource/icon/16/apps/internet-transfer.png");
			this.helpMenu = new qx.ui.menubar.Button("HELP", "resource/icon/16/actions/help-contents.png");
			this.sftpMenu = new qx.ui.menubar.Button("SFTP", "resource/icon/16/places/folder-remote.png");
			this.terminalMenu = new qx.ui.menubar.Button("TERMINAL", "resource/icon/16/apps/utilities-terminal.png");
			
			//Sub-Buttons
			
			//Add Buttons and Their Sub-Buttons
			this.menubar.add(this.homeMenu);
			this.menubar.add(this.profileMenu);
			this.menubar.add(this.officeMenu);
			this.menubar.add(this.gameMenu);
			this.menubar.add(this.mediaMenu);
			this.menubar.add(this.forumMenu);
			this.menubar.add(this.bugsMenu);
			this.menubar.add(this.wikiMenu);
			this.menubar.add(this.helpMenu);
			this.menubar.add(this.sftpMenu);
			this.menubar.add(this.terminalMenu);
			
			//add the banner
			this.Header.add(this.banner, {row:0, column:0, rowSpan:2});
			//add the Sitebar
			this.Header.add(this.sitebar, {row:0, column:1});
			//add the menubar
			this.Header.add(this.menubar, {row:1, column:1});
			
			
			//add listeners 
			
			//sitebar:
			this.loginButton.addListener("execute", this.getLoginPopup, this);
			this.signupButton.addListener("execute", this.openWindow, this);
	/*		
			//menubar:
			this.homeMenu.addListener("execute", this.openWindow, this);
			this.profileMenu.addListener("execute", this.openWindow, this);
			this.officeMenu.addListener("execute", this.openWindow, this);
			this.gameMenu.addListener("execute", this.openWindow, this);
			this.mediaMenu.addListener("execute", this.openWindow, this);
			this.forumMenu.addListener("execute", this.openWindow, this);
			
			this.wikiMenu.addListener("execute", this.openWindow, this);
			this.helpMenu.addListener("execute", this.openWindow, this);
			this.sftpMenu.addListener("execute", this.openWindow, this);
	*/		
			this.bugsMenu.addListener("execute", this.openWindow, this);
			this.terminalMenu.addListener("execute", this.openWindow, this);
			
			
		}
	}
});