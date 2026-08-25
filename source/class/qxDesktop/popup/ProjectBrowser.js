/**
 * ProjectBrowser will allow users to modify Project Data and view projects and status
 */

qx.Class.define("qxDesktop.popup.ProjectBrowser", {
	extend : qx.ui.window.Window,
	
	events : {
		"openPass" : "qx.event.type.Data", //will be fired if project created and will send project information
		"openFail" : "qx.event.type.Data"  //will be fired if project failed to create so that parent can stop listening and try again.
	},

    construct : function() {
		this.base(arguments, "qxDesktop Project Portal >> Project Browser", "resource/icon/16/apps/office-database.png");
		this.layout = new qx.ui.layout.Grid();
		//set row definitions
		this.layout.setRowFlex(0, 1);
		this.layout.setRowFlex(1, 2);


		this.layout.setColumnFlex(1, 3);
		
		
		//apply layout
		this.setLayout(this.layout);
		
		//Text fields
		this.ProjectSearch = new qx.ui.form.TextField();
		this.ProjectSearch.setRequired(false);
		this.ProjectSearch.setPlaceholder("Project Number, Name, or Location");
		//Button
		this.Search = new qx.ui.form.Button("Search");
		
		
		//List to populate with results
		this.ProjectList = new qx.ui.form.List();
		this.ProjectList.setRequired(true);
		this.ProjectList.selectionMode = "one";
		
		
		
		//Button
		this.Open =  new qx.ui.form.Button("Open");
		
		//Form
		this.searchManager = new qx.ui.form.validation.Manager();
		this.openManager = new qx.ui.form.validation.Manager();
		this.searchManager.add(this.ProjectSearch);
		this.openManager.add(this.ProjectList);
		
		//Add button listner
		this.Open.addListener("execute", this.openProject, this);
		this.Search.addListener("execute", this.searchProject, this);
		
		//Add Objects
		this.add(this.ProjectSearch.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 0, column : 0, colSpan : 2});
		this.add(this.Search.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 0, column : 3});
		this.add(this.ProjectList.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 1, column : 0, colSpan : 3});
		this.add(this.Open, {row: 2, column : 3});
		
    	
    },
    
    members : {
    	__effect : null,
		__container : null,
		__okButton : null,
		__manager : null,
		Number : null,
			
		openProject : function() {
			if (this.openManager.validate()) {
				var selectedNumber = this.ProjectList.getModelSelection();
				
				//set the message
				var data = '{'+
						'"Number":"'+selectedNumber.toString()+'",'+
						'}';
				//create the socket
				var comms = new qxDesktop.AI("projects_Projects", "openProject", data, true);
				//listen for the result (TODO: Maybe add something to pop up the loading gif)
				comms.addListener("Response", this.responseCheckOpen, this);
				comms.send();
				
			}
			else {
				var handle = qxDesktop.functions.animation.Shake(this.getContentElement().getDomElement());
			}
			
		},
		
		
		searchProject : function() { 
			//search for a project matching the text as close as possible, return 5 results.
			//throw a loading image over the list
			if (this.searchManager.validate()) {
				
				//set the message
				var message = {"MSG":"projectSearch", "searchString":qxDesktop.functions.scripts.getEncryption(this.ProjectSearch.getValue())};
				//create the socket
				//set the message
				var data = '{'+
						'"searchString":"'+this.ProjectSearch.getValue()+'",'+
						'}';
				//create the socket
				var comms = new qxDesktop.AI("projects_Projects", "searchProject", data, true);
				//listen for the result (TODO: Maybe add something to pop up the loading gif)
				comms.addListener("Response", this.responseCheckSearch, this);
				comms.send();
				
			} else {
				var handle = qxDesktop.functions.animation.Shake(this.getContentElement().getDomElement());
			}
			
		},
		
		responseCheckOpen : function(data) {
			var response = data.getData();
			
			if (response.RESULT == "PASS") {
				//return project data to parent and kill self
				//this will be used by Controls Window, for instance to Set the 
				//Status bar at the bottom.
				this.fireDataEvent("openPass", response);
				
				this.close();
			} else {
				this.fireDataEvent("openFail", response);
				this.close();
			}
		},
		
		responseCheckSearch : function(data) {
			var response = data.getData();
			
			if (response.RESULT == "PASS") {
				//delete previous answers:
				this.ProjectList.removeAll();
				//load projects returned into the list
				for (var i = 0, len = response.Data.length; i < len; i++) {

					var ListItem = new qx.ui.form.ListItem(response.Data[i].Type + ": " + response.Data[i].Facility + ", " + response.Data[i].Name, null, response.Data[i].Number);
					this.ProjectList.add(ListItem);
				}

			} else {
				//make a pop-up to let the user know that there are no results
				//TODO: Replace the following with a pop-up, this is just to get the message in short time
				var ListItem = new qx.ui.form.ListItem("NO RESULTS FOUND... TRY AGAIN!", "resource/icon/16/actions/dialog-close.png", 0);
				this.ProjectList.add(ListItem);
			}
		}
    }
});