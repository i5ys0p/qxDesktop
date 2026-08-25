qx.Class.define("qxDesktop.functions.history",
{
	extend : qxDesktop.Application,
	
	statics : 
	{
		Back : null,
		Forward : null,
		State : null,
		Title : null,
		History : null,
		
		//add commands:
		addHistory : function(history)
		{
			var LastHistory = this.getForward();
			if (LastHistory) {
				this.addBack(LastHistory);
				var dump = this.Forward.pop();
			}
			this.addForward(history);
		},
		addBack : function(history)
		{
			//this adds an event to browser history
			var historyArray = history.split(':');
			this.History.addToHistory(historyArray[0], historyArray[1]);
			this.Back.push(history);
		},
		addForward : function(history)
		{
			//this adds an event to browser history
			this.Forward.push(history);
		},
		
		//return the next value in history
		getBack : function()
		{
			//verify that history exists
			if (this.Back.valueOf) {
				//now send the latest history
				var backHistory = this.Back.pop();
				this.Back.push(backHistory);
			} else {
				var backHistory = false;
			}
			return false;//backHistory;
		},
		getForward : function()
		{
/*			//verify that history exists
			if (this.Forward.valueOf) {
				//now send the latest history
				var forwardHistory = this.Forward.pop();
				this.Forward.push(forwardHistory);
			} else {
				var forwardHistory = false;
			}
			return forwardHistory;
*/		},
		
		//extract commands
		setBack : function()
		{
			//moves the application to the back state
			var history = this.Back.pop().split(":");
			this.State = history[0];
			this.Title = history[1];
		},
		setForward : function()
		{
			//moves the application to the forward state
			var history = this.Forward.pop().split(":");
			this.State = history[0];
			this.Title = history[1];
		},
		
		//tell the browser to navigate:
		navigateBack : function()
		{
			//tell the browser to navigate back
			this.History.navigateBack();
		},
		navigateForward : function()
		{
			//tell the browser to navigate forward
			this.History.navigateForward();
		},
		
		//handle browser requests
		browserRequest : function(e)
		{
			this.State = e.getData();
			//find whether this is a back or a forward request to fire the appropriate handler
			var BackHistory = this.getBack().split(":");
			var ForwardHistory = this.getForward().split(":");
			if (this.State == BackHistory[0]) {
				this.setBack();
			} else if (this.State == ForwardHistory[0]) {
				this.setForward();
			}
		},
		
		//initialize the history
		Initialize : function ()
		{
			//setup the Back and Forward storage for internal use
			this.Back = new qx.type.Array();
			this.Forward = new qx.type.Array();
			
			//setup the History
			this.History = qx.bom.History.getInstance();
			
			//get current state of Browser History
			this.State = this.History.getState();
			this.Title = this.History.getTitle();
			
			//add the initial forward history:
			this.addHistory(this.State + ":" + this.Title);
			
			//when a browser history changes the browser dispatches a request event
			this.History.addListener("request", this.browserRequest, this);
		}
	}
});