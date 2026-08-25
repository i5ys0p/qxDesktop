/**
 * ProjectCreation will allow user to create a new project
 */

qx.Class.define("qxDesktop.popup.ProjectCreation",
{
	extend : qx.ui.window.Window,
	
	events :
	{
		"creationPass" : "qx.event.type.Data", //will be fired if project created and will send project information
		"creationFail" : "qx.event.type.Data"  //will be fired if project failed to create so that parent can stop listening and try again.
	},

    construct : function()
    {
    	//TODO: Add login protection, user shouldn't be able to access this without being logged in, but to be safe.
		this.base(arguments, "qxDesktop Project Portal >> Create Project", "resource/icon/16/actions/window-new.png");
		//create layout
		this.layout = new qx.ui.layout.Grid();
		
		//set row definitions
		this.layout.setRowFlex(0, 2);
		this.layout.setRowFlex(1, 2);
		this.layout.setRowFlex(2, 2);
		this.layout.setRowFlex(3, 2);

		this.layout.setColumnFlex(0, 1);
		
		//apply layout
		this.setLayout(this.layout);
		
		//Text fields
		this.Number = new qx.ui.form.TextField();
		this.Number.setRequired(true);
		this.Number.setPlaceholder("Project Number");
		
		this.Name = new qx.ui.form.TextField();
		this.Name.setRequired(true);
		this.Name.setPlaceholder("Project Name");
		
		this.Facility = new qx.ui.form.TextField();
		this.Facility.setRequired(true);
		this.Facility.setPlaceholder("Facility Name");

		this.Type = new qx.ui.form.TextField();
		this.Type.setRequired(true);
		this.Type.setPlaceholder("Facility Type");
		
		//Selection Boxes
		//TODO: Add combo boxes with users names that has value of user's ID
		//TODO: Add autocomplete settings to these comboboxes
		
		//Button
		this.Create =  new qx.ui.form.Button("Create");
		
		//Form
		this.formManager = new qx.ui.form.validation.Manager();
		this.formManager.add(this.Number, qx.util.Validate.range(200300, 99999999, "Valid Project Numbers are 200300 to 99999999"));
		this.formManager.add(this.Name);
		this.formManager.add(this.Facility);
		this.formManager.add(this.Type);
		
		//Add button listner
		this.Create.addListener("execute", this.checkInput, this);
		
		//Add Objects
		this.add(this.Number.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 0, column : 0, colSpan : 2});
		this.add(this.Name.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 1, column : 0, colSpan : 2});
		this.add(this.Facility.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 2, column : 0, colSpan : 2});
		this.add(this.Type.set({
			allowShrinkX: false,
			paddingTop: 3
		}), {row: 3, column : 0, colSpan : 2});
		this.add(this.Create, {row: 4, column : 1});
		
    	
    },
    
    members :
    {
    	__effect : null,
		__container : null,
		__okButton : null,
		__manager : null,
		
		checkInput : function()
		{
			if (this.formManager.validate())
			{
				
				
				//set the message
				var data = '{'+
						'"Number":"'+this.Number.getValue()+'",'+
						'"Name":"'+this.Name.getValue()+'",'+
						'"Facility":"'+this.Facility.getValue()+'",'+
						'"Type":"'+this.Type.getValue()+'"'+
						'}';
				//create the socket
				var comms = new qxDesktop.AI("projects_Projects", "createProject", data, true);
				//listen for the result (TODO: Maybe add something to pop up the loading gif)
				comms.addListener("Response", this.responseCheck, this);
				comms.send();
				
			}
			else
			{
				var handle = qxDesktop.functions.animation.Shake(this.getContentElement().getDomElement());
			}
			
		},
		
		responseCheck : function(data) 
		{
			var response = data.getData();
			
			if (response.RESULT == "PASS") {
				//return project data to parent and kill self
				//this will be used by Controls Window, for instance to Set the 
				//Status bar at the bottom.
				this.fireDataEvent("creationPass", response);
				
				this.close();
			}
		}
    }
});