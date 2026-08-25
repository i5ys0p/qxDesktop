/**
 * qxDesktop.functions.Desktop
 * this will extend the container for the application.
 * Then Header will extend this and footer will extend header
 * Finally Desktop will contain the constructor and will extend the footer.
 * 
 * Architecture of all files:
 * functions extends the container
 * Header extends the functions
 * Footer extends the Header
 * Desktop extends the Footer 
 * Construct is in the Desktop.
 * 
 * Header is made 
 * 
 * there needs to be another File for Mobile Version.
 * 
 */

qx.Class.define("qxDesktop.functions.Desktop", {
	
	extend : qx.ui.container.Composite,
	
	members : {
		//Standard build revision 
		Version : "23.02",
		
		Build : "1500",
		
		BuildVersion : null,
		
		getBuildVersion : function() {
			this.BuildVersion = new qx.ui.basic.Label("qxDesktop "+this.Version + " Build " + this.Build);
		},
		
		//user data:
		User: {
			LoggedIn : false,
			Name : null,
			DisplayName : null,
			Level : 0,
			Group : null
		},
		
		//
		WindowManager: null,
		Header: null,
		Footer: null,
		WorkSpace: null,
		loginChange: null,
		name: null,
		addWindow : function(win) {
			this.WorkSpace.add(win);
		},
		BuildDesktop: function() {
			
		},
		
		setLoginButton: function(data) {
			this.loginButton.removeListener("execute", this.getUserPage, this);
			var response = data.getData();
			
			
			if (response.RESULT == "LOGGED-IN") {
				
				qxDesktop.constants.User.LoggedIn = true;
				qxDesktop.constants.User.Name = response.Data.Name;
				qxDesktop.constants.User.DisplayName = response.Data.DisplayName;
				qxDesktop.constants.User.Level = parseInt(response.Data.Level);
				qxDesktop.constants.User.Group = response.Data.Group;
				
				
				this.loginButton.setLabel(qxDesktop.constants.User.DisplayName);
				this.loginButton.addListener("execute", this.getUserPage, this);
				
			} else {
				this.loginButton.setLabel("Login");
				this.loginButton.addListener("execute", this.getLoginPopup, this);
			}
		},

		getLoginPopup: function(e) {
			//this one is not married to the container
			
			var Popup = new qxDesktop.popup.Login();
			Popup.addListener("setLoginButton", this.setLoginButton, this);
			Popup.open();
			Popup.moveTo(qx.bom.Viewport.getWidth()-210,90);
			Popup.setWidth(200);
			Popup.setHeight(200);
		},
		
		getUserPage: function() {
			if (qxDesktop.constants.User.loggedIn) {
				if (qxDesktop.constants.User.loginName == 'sysop') {
					var Window = new qxDesktop.window.Admin();
					this.WorkSpace.add(Window);
					Window.open();
					Window.maximize();
				} else {
					var Window = new qxDesktop.window.User();
					this.WorkSpace.add(Window);
					Window.open();
					Window.maximize();
				}
			} else {
				this.getLoginPopup();
			} 
		},
		
		openWindow: function(e) {
			var name = e.getTarget().getLabel();
			//find the window to open
			switch (name) {
			case "HOME":
				var window = new qxDesktop.window.WebBrowser("http://www.youtube.com/embed/?listType=user_uploads&list=UCaPJwwWbxIWHthrfOn9z5zg")
				break;
			
			case "TERMINAL":
				var window = new qxDesktop.window.Terminal();
				break;
				
			case "WIKI":
				var window = new qxDesktop.window.Wiki();
				break;
				
			case "BUGS":
				var window = new qxDesktop.pages.Bugs.Window();
				break;
				
			case "KNOWLEDGE":
				var window = new qxDesktop.window.KnowledgeBase();
				break;
				
			case "SFTP":
				var window = new qxDesktop.window.SFTP();
				break;
				
			case "HELP":
				var window = new qxDesktop.window.Help();
				break;
				
			case "Games":
			case "GAMES":
				var window = new qxDesktop.window.WebBrowser("https://scratch.mit.edu/projects/366483967/embed")
				break;
			case "Calculator":
				var window = new qxDesktop.window.Calculator();
				break;
			case "Create Account":
				var window = new qxDesktop.window.Signup();
				break;
			default :
				var window = new qxDesktop.window.Lost();
			
			}
			//////////////////////////////////////////////
			var caption = window.get("caption");
			//TODO, use a global variable for the "qxDesktop Project Portal >> " header.
			//Use that global variable length to know where to start, use length+5 to end
			var label = '';
			if (caption.length > 8) {
				label = caption.substring(0, 5) + "...";
			} else {
				label = caption;
			}
			var icon = window.get("icon");
			var button = new qx.ui.form.ToggleButton(label, icon);
			button.setToolTipText(caption);
			
			//tie button to window
			button.setUserData("Window", window);
			window.setUserData("TaskbarButton", button);
			
			//bind the button to window and window to button for active
			window.bind("active", button, "value");
			button.bind("value", window, "active");
			//window.bind("caption", button, "label");
			//window.bind("icon", button, "icon");
			
			//add listeners
			window.addListener("close", this.closeWindow, this);
			button.addListener("mousedown", this.toggleWindow, this);
			
			this.WorkSpace.add(window);
			this.Taskbar.add(button);
			window.open();
			//window.maximize();
		},
		
		closeWindow: function(e) {
			var button = e.getTarget().getUserData("TaskbarButton");
			if (button !==null){
				button.destroy();
			}
		},
		
		toggleWindow: function(e) {
			var window = e.getTarget().getUserData("Window");
			//toggle the window:
			if (window !==null){
				if (window.isActive() && window.isVisible()) {
					window.minimize();
				} else {
					window.restore();
					window.maximize();
				}
			}
		}

	}
});