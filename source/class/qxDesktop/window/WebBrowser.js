//TODO: Find a way to read the array without removing the record and reloading it 
//TODO: If no way, then move array controls to function for cleaner code
qx.Class.define("qxDesktop.window.WebBrowser",
{
	extend : qx.ui.window.Window,
	
	construct : function(startURL)
	{
		this.base(arguments, "qxDesktop >> "+startURL, "resource/icon/22/apps/office-web.png");
		var layout = new qx.ui.layout.VBox();
		layout.setSeparator("separator-vertical");
		
		this.setLayout(layout);
		this.setContentPadding(0);
		this.BackHistory = new qx.type.Array();
		this.ForwardHistory = new qx.type.Array();
		this.txtUrl = new qx.ui.form.TextField().set({
			marginLeft: 1,
			value: startURL,
			padding: 2,
			alignY: "middle"
		});
		this.Webiframe = new qx.ui.embed.Iframe().set({
			width: 400,
			height: 300,
			minWidth: 200,
			minHeight: 150,
			source: this.txtUrl.getValue(),
			decorator : null
		});
		var toolbar = new qx.ui.toolbar.ToolBar();
		this.add(toolbar);
		
		//set current page into the forward history
		this.ForwardHistory.push(this.txtUrl.getValue());
		var btnBack = new qx.ui.toolbar.Button(null, "resource/icon/16/actions/go-previous.png");
		btnBack.addListener("execute", function(e) {
			//first record is page we want to navigate too, and load to ForwardHistory, for the purpose of keeping current in Forward
			var thisURL = this.BackHistory.pop();
			//before we push to Forward, we want to set tool-tip on Forward.
			var forwardURL = this.ForwardHistory.pop();
			btnForward.setToolTipText("Navigate to: "+forwardURL);
			this.ForwardHistory.push(forwardURL);
			this.ForwardHistory.push(thisURL);
			//set the text field to the new page
			this.txtUrl.setValue(thisURL);
			//surf to the new page
			this.surfTo(thisURL);
			//now enable the forward button
			btnForward.setEnabled(true);
			//check if there is anything left in back history
			if (this.BackHistory.valueOf() > 0) 
			{
				//set the tool tip by popping and reloading
				var backURL = this.BackHistory.pop();
				btnBack.setToolTipText("Navigate to: "+backURL);
				//now put the record back into the queue
				this.BackHistory.push(backURL);
				btnBack.setEnabled(true);
			} else {
				btnBack.setToolTipText("No History to Navigate to.");
				btnBack.setEnabled(false);
			}
		}, this);
		toolbar.add(btnBack);
		
		var btnForward = new qx.ui.toolbar.Button(null, "resource/icon/16/actions/go-next.png");
		btnForward.addListener("execute", function(e) {
			//the current page is the first record, dump it into BackHistory load tool tip, and enable button for Back
			var backURL = this.ForwardHistory.pop();
			this.BackHistory.push(backURL);
			btnBack.setToolTipText("Navigate to: "+backURL);
			btnBack.setEnabled(true);	
			//the next page is the one we want to load (make current)
			var thisURL = this.ForwardHistory.pop();
			//ForwardHistory holds current page, also need to update the txt field and finally surf it
			//we will re load this page into history below, 
			//if there is a way to read the newest record without removing it would be handy to do that here
			this.txtUrl.setValue(thisURL);
			this.surfTo(thisURL);
			//check if there is anything left in forward history there is always one record (the current page)
			if (this.ForwardHistory.valueOf() > 0 )
			{
				//set button enabled because history still exists
				btnForward.setEnabled(true);
				//get the next url
				var nextURL = this.ForwardHistory.pop();
				//set tool tip
				btnForward.setToolTipText("Navigate to: "+nextURL);
				//put the nextURL back into the history
				this.ForwardHistory.push(nextURL);
				//put the thisURL back into history (again, if we can read records without removing this can be cleaned up.
				this.ForwardHistory.push(thisURL);
			} else {
				//no history left in this queue disable the button
				btnForward.setEnabled(false);
				//set the tooltip and load this URL, ForwardHistory place holds current page
				btnForward.setToolTipText("No History to Navigate to.");
			}
		}, this);
		toolbar.add(btnForward);
		
		// IE does not allow access to an iframes history object
		// Firefox applies history changes to the main window
		// Opera throws a script error when trying to go forward or back
		// Modified to create an internal history, no need to use browser, this makes functionality better across browsers
		
		btnForward.setEnabled(false);
		btnBack.setEnabled(false);
		
		btnForward.setToolTipText("No History to Navigate to.");
		btnBack.setToolTipText("No History to Navigate to.");
		
		this.txtUrl.addListener("keypress", function(e) {
			if (e.getKeyIdentifier() == "Enter") {
				this.surfTo(this.txtUrl.getValue());
				//first, dump forward history into a holder to load back history, and tool tip 
				//remember Forward holds current page.
				var backURL = this.ForwardHistory.pop();
				this.BackHistory.push(backURL);
				btnBack.setToolTipText("Navigate to: "+backURL);
				//now clear forward history, this is a new url so Forward is no longer valid
				this.ForwardHistory.removeAll();
				//now add this as current page to ForwardHistory
				this.ForwardHistory.push(this.txtUrl.getValue());
				//enable back button
				btnBack.setEnabled(true);
				//disable Forward button and set tool tip
				btnForward.setEnabled(false);
				btnForward.setToolTipText("No History to Navigate to.");
			}
		}, this);
		toolbar.add(this.txtUrl, {flex: 1});
		
		//this button does the same as the enter key listener from above
		var btnGo = new qx.ui.toolbar.Button(null, "resource/icon/16/actions/media-playback-start.png");
		btnGo.addListener("execute", function(e) {
			this.surfTo(this.txtUrl.getValue());
			//first, dump forward history into a holder to load back history, and tool tip 
			//remember Forward holds current page.
			var backURL = this.ForwardHistory.pop();
			this.BackHistory.push(backURL);
			btnBack.setToolTipText("Navigate to: "+backURL);
			//now clear forward history, this is a new url so Forward is no longer valid
			this.ForwardHistory.removeAll();
			//now add this as current page to ForwardHistory
			this.ForwardHistory.push(this.txtUrl.getValue());
			//enable back button
			btnBack.setEnabled(true);
			//disable Forward button and set tool tip
			btnForward.setEnabled(false);
			btnForward.setToolTipText("No History to Navigate to.");
		}, this);
		toolbar.add(btnGo);
		//add the iFrame to the web browser
		this.add(this.Webiframe, {flex: 1});
	},
	
	members :
	{
		surfTo : function(url)
		{
			if (url.indexOf("http://") !== 0) {
				url = "http://" + url;
				this.txtUrl.setValue(url);
			}
			this.setCaption("qxDesktop >> "+url);
			this.Webiframe.setSource(url);
		}
	}
});