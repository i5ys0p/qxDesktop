/**
 * qxDesktop.functions.Controls
 * this will be the one that contains the functions and extends the window.
 * The others will be added and the constructor goes in the .window.Controls file.
 * It will be an extension of Menubar, which is an extension of TabView which is an 
 * extension of this file. Because everything has a TabView and some Menubars aren't real menus.
 * Maybe not anything other than an extension and place holder for future additions.
 * 
 * Architecture of all windows:
 * functions extend the window
 * TabView extends the functions
 * window extends the TabView   Menubar extends the TabView
 *                              window extends the Menubar 
 * window contains the constructor.
 * 
 */

qx.Class.define("qxDesktop.functions.Controls", {
	
	extend : qx.ui.window.Window,
	
	statics : {
		IOText : null,
		DeviceText : null,
		ConveyorText : null,
		DeviceTableModel : null,
		DeviceTable : null,
		ConveyorTableModel : null,
		ConveyorTable : null,
		IOTableModel : null,
		IOTable : null
	},
	
	members : {
		Version : "1.7",
		
		Build : "0503",
		
		BuildVersion : null,
		
		getBuildVersion : function() {
			this.BuildVersion = new qx.ui.basic.Label("");
			//this.BuildVersion = new qx.ui.basic.Label("qxDesktop Project Portal "+this.Version + " Build " + this.Build);
		},
		
		//user data:
		User: {
			LoggedIn : false,
			Name : null,
			DisplayName : null,
			Level : 0,
			Group : null
		},
		
		AlarmMessage : null,
		Number : null,
		Name : null,
		Facility : null,
		Type : null,
		
		newButton : null,
		openButton : null,
		reloadButton : null,
		importButton : null,
		
		/**
		 * CreateProject - Define
		 */
		createProject : function() {
			//open a window to create a project 
			//TODO: move this to somewhere global as it may be needed from multiple locations
			this.ProjectCreationWindow = new qxDesktop.popup.ProjectCreation();
			this.ProjectCreationWindow.open();
			this.ProjectCreationWindow.moveTo(50, 120);
			this.ProjectCreationWindow.setWidth(400);
			this.ProjectCreationWindow.setHeight(200);
			this.ProjectCreationWindow.addListener("creationPass", this.setProject, this);
		},
		
		/**
		 * CreateProject - Define
		 */		
		setProject : function (data) {
			var response = data.getData();
			//Set the project in response to the status bar
			this.Number = response.Data.Number;
			this.Name = response.Data.Name;
			this.Facility = response.Data.Facility;
			this.Type = response.Data.Type;
			this.setStatus("Project -> |Number:"+this.Number+"| |Name:"+this.Name+"| |Facility:"+this.Facility+"| |Type:"+this.Type+"| -> Loaded...");
			
			this.closeButton.setEnabled(true);
			
			
			//need to kill tabs and reload:
			this.remove(this.Tabs);
			this.getTabs("Project");
			this.add(this.Tabs, {row: 2, column: 1, rowSpan: 0});
			
		},
		

		openProject : function () {
			//retreives a list of projects this user may open
			var window = new qxDesktop.popup.ProjectBrowser();
			window.open();
			window.moveTo(50, 120);
			window.setWidth(400);
			window.setHeight(200);
			window.addListener("openPass", this.setProject, this);
			//this.closeButton.setEnabled(true);
		},
		
		/**
		 * closeProject:
		 * Will close currently opened project and will reload global tabs
		 */
		closeProject : function () {
			this.closeButton.setEnabled(false);
		},
		
		/**
		 * ReloadProject:
		 * Will retrieve Conveyors, Devices and I/O from the database and load the tables.
		 * If the data isn't available it will just be blank.
		 * Save button should be set to false enable because there will not be anything to save
		 * Save flags on each tab should be also set to false.
		 * When changes are made at a tab, then the save flag goes true.
		 */
		reloadProject : function () {
			
		},
		
		/**
		 * SaveProject:
		 * IS enabled when a change to a table was made by a user, or a CSV is imported
		 * When clicked it will only save to Conveyors, Devices or I/O tables on the database.
		 */
		saveProject : function () {
			//saves tables to database
			
		},
		
		/**
		 * This will be enabled anytime a project is opened.
		 * IT will create a new project and then save all of the tabs with data to that project
		 * Should pull up the create a project window.
		 */
		saveAsProject : function () {
			//saves tables to database
		},
		
		deleteProject : function () {
			//saves tables to database
		},
		
		
		/**
		 * ImportCSVTab:
		 * This function will look at CSV from conveyors, devices and I/O.
		 * If there is data in them it will convert and put the data into the Tables for the respective CSV
		 * Once that is done it will empty the CSV view so that it won't get used again.
		 * If there is an error, it will identify to the best it can, and it will leave the data in the CSV, but not load it to the table.
		 * Once it is loaded to the table a Save command will load it to the Database.
		 * 
		 * TODO: If Conveyors CSV and Devices CSV is empty, create those tables from the I/O, if not create those tables from those CSVs.
		 * 
		 */
		importProject : function () {
			//needs to look at all CSV items (3 total)
			//init AlarmMessage
			var AlarmMessage = null;
			var StatusUDT = null;
			//set text areas to strings
			var ioCSV = qxDesktop.functions.Controls.IOText.getValue();
			var deviceCSV = qxDesktop.functions.Controls.DeviceText.getValue();
			var conveyorCSV = qxDesktop.functions.Controls.ConveyorText.getValue();
			
			//set flags for CSVs
			//this is used to determine message for ioImport
			var deviceCSVflag = true;
			var conveyorCSVflag = true;
			
			//set variables
			var rowData = [];
			var thisRow = [];
			var rowMeta = [];
			var index = 0;
			//first do conveyorCSV
			if (conveyorCSV) {
				//delete all rows first:
				qxDesktop.functions.Controls.ConveyorTableModel.removeRows(0, qxDesktop.functions.Controls.ConveyorTableModel.getRowCount());
				//set flag
				conveyorCSVflag = false; //we have a table, don't need to make one.
				//build table:
				rowData = [];
				thisRow = [];
				rowMeta = conveyorCSV.split("\n"); //a variable for each row needs to be split by comma next.
				for (index = 0; index < rowMeta.length; index++) {
			        thisRow = rowMeta[index].split(",");
			        //check thisRow before adding. Throw exception if fail
			        if (thisRow.length != 8) {
			        	//throw Alarm and exit
			        	AlarmMessage = "<b>Invalid data at Row " + index.toString() + " from Conveyor CSV Tab.</b><br>" +
			        			"Fix this CSV and try again.";
			        	break;
			        }
			        //TODO: make status prefix a global thing
					//Start with Prefix and Type
					StatusUDT = "HMI_Status.Conveyor." + thisRow[0].replace("-", "_"); 
			        //no alarm thrown for this row, put it into rowData
			        rowData.push([ index, thisRow[0], thisRow[1], thisRow[2], thisRow[3], thisRow[4], thisRow[5], thisRow[6].replace(" ", ","), thisRow[7], StatusUDT]);
			    }
				if (AlarmMessage) {
					//qxDesktop.functions.menus.throwAlarmMessage("Conveyor CSV", qx.util.Base64.encode(AlarmMessage));
					return false;
				} else {
					//valid data in CSV, put it into table:
					qxDesktop.functions.Controls.ConveyorTableModel.addRows(rowData);
				}
				
			} else {
				//set conveyorCSV for message:
				conveyorCSV = "The man in black fled across the desert..."
			}
			
			//next do deviceLIST
			if (deviceCSV) {
				//delete all rows first:
				qxDesktop.functions.Controls.DeviceTableModel.removeRows(0, qxDesktop.functions.Controls.DeviceTableModel.getRowCount());
				//set flag
				deviceCSVflag = false;
				//set variable items:
				var Type = null;
				var FlowStop = null;
				//build table:
				rowData = [];
				thisRow = [];
				rowMeta = deviceCSV.split("\n"); //a variable for each row
				for (index = 0; index < rowMeta.length; index++) {
					//find Device Type
					//fix _ to - incase the list is wrong
					rowMeta[index] = rowMeta[index].replace("_", "-");
					//set Type
					Type = rowMeta[index].substring(0,2);
					//adjust Type for EPC
					if (Type == "EP") {
						Type = "EPC";
					}
					FlowStop = rowMeta[index].substring(rowMeta[index].indexOf("-")+1);
					//For Unloads stop second belt on finger.
					if (FlowStop.substring(0,1) == "U") {
						FlowStop = FlowStop.replace("-1", "-2");
					}
					//TODO: make status prefix a global thing
					//Start with Prefix and Type
					StatusUDT = "HMI_Status.CS." + Type; 
					//add number group for this type and a dot (.)
					StatusUDT += rowMeta[index].substring(Type.length, rowMeta[index].indexOf("-")) + ".";
					//add the unique name portion based on conveyor
					StatusUDT += rowMeta[index].substring(rowMeta[index].indexOf("-")+1);
						//rowMeta[index].substring(rowMeta[index].indexOf("-") + 1);
					rowData.push([ index, rowMeta[index], Type, FlowStop, "Not Yet Known", StatusUDT]);
			      }
				if (AlarmMessage) {
					//qxDesktop.functions.menus.throwAlarmMessage("Conveyor CSV", qx.util.Base64.encode(AlarmMessage));
					return false;
				} else {
					//valid data in CSV, put it into table:
					qxDesktop.functions.Controls.DeviceTableModel.addRows(rowData);
				}
			} else {
				//set conveyorCSV for message:
				deviceCSV = "...and the gunslinger followed."
			}
			
			//finally do ioCSV, at this point flags should be set
			if (ioCSV) {
				//this will get sent to server and then server will send back the matrix.
				//if CSV of conveyors and devices are empty this will need to return those tables as well from the server.
				//I let the server do this logic so that the code is not exposed to the public.
				
				//GODDAMMIT! I had this done and it fucking crashed
				//set the message
				var messageIO = {"MSG":"ioImport",
						"ProjectNumber":qxDesktop.functions.scripts.getEncryption(this.Number),
						"ConveyorFlag": conveyorCSVflag,
						"DeviceFlag": deviceCSVflag,
						"DEVICE":qxDesktop.functions.scripts.getEncryption(deviceCSV),
						"IO":qxDesktop.functions.scripts.getEncryption(ioCSV)};
				//create the socket
				var commsIO = new qxDesktop.tools.message(messageIO);
				//listen for the result (TODO: Maybe add something to pop up the loading gif)
				commsIO.addListener("Response", this.responseCheckIO, this);
				commsIO.send();
				
			}
		},
		
		/**
		 * 
		 */
		responseCheckIO : function(data) {
			var rawData = "";
			var rowData = [];
			var thisRow = [];
			var rowMeta = [];
			var index = 0;
			var ii = 0;
			var rowCount = 0;
			var cellValue = "";
			//var rowData = [];
			var response = data.getData();
			var AlarmMessage = null;
			
			if (response.RESULT == "PASS") {
				//now need to decode the data for each tab,
				if (response.IO == "PASS") {
					this.setIOTable(qxDesktop.functions.scripts.getDecryption(response.IOTable));
				} else {
					//io failed
					this.AlarmMessage = "<b>Server failed to return data for IO Table.</b><br>" +
        				"Check Import Data.";
				}
				if (this.AlarmMessage) {
					//qxDesktop.functions.menus.throwAlarmMessage("IO Import", qx.util.Base64.encode(AlarmMessage));
					return false;
				} else {
					//valid data in CSV, put it into table:
					qxDesktop.functions.Controls.IOTableModel.addRows(rowData);
				}
				if (response.Devices == "PASS") {
					if (response.DevicesIncluded == "YES") {
						//response.DeviceTable should have all columns for the table
						rawData = qxDesktop.functions.scripts.getDecryption(response.DeviceTable);
						rowMeta = rawData.split("\n");
						rowData = [];
						//now we have rows that need to be split into fields:
						for (index = 0; index < rowMeta.length; index++) {
							thisRow = rowMeta[index].split(",");
							//Check correct amount of data
							if (thisRow.length != 6) {
					        	//throw Alarm and exit
					        	AlarmMessage = "<b>Invalid data at Row " + index.toString() + " from Server for Device Table.</b><br>" +
					        			"Check I/O Import Data.";
					        	break;
					        }
							rowData.push([ thisRow[0], thisRow[1], thisRow[2], thisRow[3], thisRow[4], thisRow[5] ]);
						}
						if (AlarmMessage) {
							//qxDesktop.functions.menus.throwAlarmMessage("IO Import", qx.util.Base64.encode(AlarmMessage));
							return false;
						} else {
							//valid data in CSV, put it into table:
							qxDesktop.functions.Controls.DeviceTableModel.removeRows(0, qxDesktop.functions.Controls.DeviceTableModel.getRowCount());
							qxDesktop.functions.Controls.DeviceTableModel.addRows(rowData);
						}
					} else {
						//if devices aren't included I should still get the Estop Relays
						//do something with response.DeviceTable to pull name and Estop to put into table
						rawData = qxDesktop.functions.scripts.getDecryption(response.DeviceTable);
						rowMeta = rawData.split("\n");
						rowData = [];
						//now we have rows that need to be split into fields:
						for (index = 0; index < rowMeta.length; index++) {
							thisRow = rowMeta[index].split(",");
							//Check correct amount of data
							if (thisRow.length != 2) {
					        	//throw Alarm and exit
					        	AlarmMessage = "<b>Invalid data at Row " + index.toString() + " from Server for Device Table.</b><br>" +
					        			"Check I/O Import Data. And Device List.";
					        	break;
					        }
							//find the row index that matches the Device-Name:
							rowCount = this.DeviceTableModel.getRowCount();
							for (ii = 0; ii < rowCount; ii++) {
								//find the matching Device Name and update it's relay:
								cellValue = this.deviceTableModel.getValue(1, ii);
								if (cellValue == thisRow[0]) {
									//match found, set value
									this.DeviceTableModel.setValue(4, ii, thisRow[1]);
								}//TODO: throw an error if it can't find a match in this loop, use a flag before going into this loop
							}
						}
						//finished the data, check alarm message here:
						
					}
				} 
				if (response.Conveyors == "PASS") {
					if (response.ConveyorsIncluded == "YES") {
						//do something with response.ConveyorTable
						rawData = qxDesktop.functions.scripts.getDecryption(response.ConveyorTable);
						rowMeta = rawData.split("\n");
						rowData = [];
						//now we have rows that need to be split into fields:
						for (index = 0; index < rowMeta.length; index++) {
							thisRow = rowMeta[index].split(",");
							//Check correct amount of data
							if (thisRow.length != 9) {
					        	//throw Alarm and exit
					        	AlarmMessage = "<b>Invalid data at Row " + index.toString() + " from Server for Conveyor Table.</b><br>" +
					        			"Check I/O Import Data.";
					        	break;
					        }
							rowData.push([ thisRow[0], thisRow[1], thisRow[2], thisRow[3], thisRow[4], thisRow[5], thisRow[6], thisRow[7], thisRow[8] ]);
						}
						if (AlarmMessage) {
							//qxDesktop.functions.menus.throwAlarmMessage("IO Import", qx.util.Base64.encode(AlarmMessage));
							return false;
						} else {
							//valid data in CSV, put it into table:
							qxDesktop.functions.Controls.ConveyorTableModel.removeRows(0, qxDesktop.functions.Controls.ConveyorTableModel.getRowCount());
							qxDesktop.functions.Controls.DeviceTableModel.addRows(rowData);
						}
					} else {
						//conveyors aren't included because they weren't requested do nothing
					}
				}
			}
		},
		
		/**
		 * 
		 */
		setIOTable : function(rawData){
			var rowData = [];
			var thisRow = [];
			var rowMeta = [];
			var index = 0;
			var ii = 0;
			var rowCount = 0;
			var cellValue = "";
			//do something with response.IOTable
			rowMeta = rawData.split("\n");
			rowData = [];
			//now we have rows that need to be split into fields:
			for (index = 0; index < rowMeta.length; index++) {
				thisRow = rowMeta[index].split(",");
				//Check correct amount of data
				if (thisRow.length != 5) {
		        	//throw Alarm and exit
		        	this.AlarmMessage = "<b>Invalid data at Row " + index.toString() + " from Server for IO Table.</b><br>" +
		        			"Check Import Data.";
		        	break;
		        }
				rowData.push([ thisRow[0], thisRow[1], thisRow[2], thisRow[3], thisRow[4] ]);
			}
			if (this.AlarmMessage) {
				return false;
			} else {
				//valid data in CSV, put it into table:
				qxDesktop.functions.Controls.IOTableModel.addRows(rowData);
				return true;
			}
		},
		
		/**
		 * 
		 */
		setDeviceTable : function(rawData){
			var rowData = [];
			var thisRow = [];
			var rowMeta = [];
			var index = 0;
			var ii = 0;
			var rowCount = 0;
			var cellValue = "";
			//do something with response.IOTable
			rowMeta = rawData.split("\n");
			rowData = [];
			//now we have rows that need to be split into fields:
			for (index = 0; index < rowMeta.length; index++) {
				thisRow = rowMeta[index].split(",");
				//Check correct amount of data
				if (thisRow.length != 5) {
		        	//throw Alarm and exit
		        	this.AlarmMessage = "<b>Invalid data at Row " + index.toString() + " from Server for IO Table.</b><br>" +
		        			"Check Import Data.";
		        	break;
		        }
				rowData.push([ thisRow[0], thisRow[1], thisRow[2], thisRow[3], thisRow[4] ]);
			}
			if (this.AlarmMessage) {
				return false;
			} else {
				return rowData;
			}
		}
	}
});