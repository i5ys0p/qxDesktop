/* ************************************************************************

   Copyright: 2025 undefined

   License: MIT license

   Authors: undefined

************************************************************************ */

qx.Theme.define("qxDesktop.theme.Color",
{
	  extend : qx.theme.modern.Color,

	  colors :
	  {
	    /*
	    ---------------------------------------------------------------------------
	      BACKGROUND COLORS Updated to Dark Theme
	    ---------------------------------------------------------------------------
	    */

	    // application, desktop, ...
	    "background-application" : "#000000",

	    // pane color for windows, splitpanes, ...
	    "background-pane" : "#2B2B2B",

	    // textfields, ...
	    "background-light" : "#1A1A1A",

	    // headers, ...
	    "background-medium" : "#303030",

	    // splitpane
	    "background-splitpane" : "#AFAFAF",

	    // tooltip, ...
	    "background-tip" : "#ffffdd",

	    // error tooltip
	    "background-tip-error": "#C72B2B",

	    // tables, ...
	    "background-odd" : "#4A4A4A",

	    // progress bar
	    "progressbar-background" : "black",




	    /*
	    ---------------------------------------------------------------------------
	      TEXT COLORS Updated to Dark Theme
	    ---------------------------------------------------------------------------
	    */

	    // other types
	    "text-light" : "#45b045",
	    "text-gray" : "#3c9a3c",

	    // labels
	    "text-label" : "#1fb71f",

	    // group boxes
	    "text-title" : "#189018",

	    // text fields
	    "text-input" : "#11e411",

	    // states
	    "text-hovered"  : "#33c133",
	    "text-disabled" : "#008500",
	    "text-selected" : "#00eb00",
	    "text-active"   : "#11e411",
	    "text-inactive" : "#11e411",
	    "text-placeholder" : "#008500",






	    /*
	    ---------------------------------------------------------------------------
	      BORDER COLORS
	    ---------------------------------------------------------------------------
	    */

	    "border-inner-scrollbar" : "black",

	    // menus, tables, scrollbars, list, etc.
	    "border-main" : "#4d4d4d",
	    "menu-separator-top" : "#C5C5C5",
	    "menu-separator-bottom" : "#FAFAFA",

	    // between toolbars
	    "border-separator" : "#808080",
	    "border-toolbar-button-outer" : "#b6b6b6",
	    "border-toolbar-border-inner" : "#f8f8f8",
	    "border-toolbar-separator-right" : "#f4f4f4",
	    "border-toolbar-separator-left" : "#b8b8b8",

	    // text fields
	    "border-input" : "#334866",
	    "border-inner-input" : "black",

	    // disabled text fields
	    "border-disabled" : "#B6B6B6",

	    // tab view, window
	    "border-pane" : "#00204D",

	    // buttons
	    "border-button" : "#666666",

	    // tables (vertical line)
	    "border-column" : "#CCCCCC",

	    // focus state of text fields
	    "border-focused" : "#99C3FE",

	    // invalid form widgets
	    "invalid" : "#990000",
	    "border-focused-invalid" : "#FF9999",

	    // drag & drop
	    "border-dragover" : "#33508D",

	    "keyboard-focus" : "black",


	    /*
	    ---------------------------------------------------------------------------
	      TABLE COLORS Updated to Dark Theme
	    ---------------------------------------------------------------------------
	    */

	    // equal to "background-pane"
	    "table-pane" : "#212121",

	    // own table colors
	    // "table-row-background-selected" and "table-row-background-focused-selected"
	    // are inspired by the colors of the selection decorator
	    "table-focus-indicator" : "#0880EF",
	    "table-row-background-focused-selected" : "#084FAB",
	    "table-row-background-focused" : "#80B4EF",
	    "table-row-background-selected" : "#084FAB",

	    // equal to "background-pane" and "background-odd"
	    "table-row-background-even" : "#212121",
	    "table-row-background-odd" : "#404040",

	    // equal to "text-selected" and "text-label"
	    "table-row-selected" : "#1a1a1a",
	    "table-row" : "#fffefe",

	    // equal to "border-collumn"
	    "table-row-line" : "#CCC",
	    "table-column-line" : "#CCC",

	    "table-header-hovered" : "black",

	    /*
	    ---------------------------------------------------------------------------
	      PROGRESSIVE TABLE COLORS Updated for Dark Theme
	    ---------------------------------------------------------------------------
	    */

	    "progressive-table-header"              : "#AAAAAA",
	    "progressive-table-header-border-right" : "#1a1a1a",


	    "progressive-table-row-background-even" : "#1a1a1a",
	    "progressive-table-row-background-odd"  : "#171717",

	    "progressive-progressbar-background"         : "gray",
	    "progressive-progressbar-indicator-done"     : "#CCCCCC",
	    "progressive-progressbar-indicator-undone"   : "black",
	    "progressive-progressbar-percent-background" : "gray",
	    "progressive-progressbar-percent-text"       : "black",


	    /*
	    ---------------------------------------------------------------------------
	      CSS ONLY COLORS
	    ---------------------------------------------------------------------------
	    */
	    "selected-start" : "#004DAD",
	    "selected-end" : "#00368A",
	    "background-selected" : "#00368A",

	    "tabview-background" : "#07125A",

	    "shadow" : qx.core.Environment.get("css.rgba") ? "rgba(0, 0, 0, 0.4)" : "#999999",

	    "pane-start" : "#FBFBFB",
	    "pane-end" : "#F0F0F0",

	    "group-background" : "#525252",
	    "group-border" : "#B4B4B4",

	    "radiobutton-background" : "#EFEFEF",

	    "checkbox-border" : "#314A6E",
	    "checkbox-focus" : "#87AFE7",
	    "checkbox-hovered" : "#B2D2FF",
	    "checkbox-hovered-inner" : "#D1E4FF",
	    "checkbox-inner" : "#EEEEEE",
	    "checkbox-start" : "#E4E4E4",
	    "checkbox-end" : "#F3F3F3",
	    "checkbox-disabled-border" : "#787878",
	    "checkbox-disabled-inner" : "#CACACA",
	    "checkbox-disabled-start" : "#D0D0D0",
	    "checkbox-disabled-end" : "#D8D8D8",
	    "checkbox-hovered-inner-invalid" : "#FAF2F2",
	    "checkbox-hovered-invalid" : "#F7E9E9",

	    "radiobutton-checked" : "#005BC3",
	    "radiobutton-disabled" : "#D5D5D5",
	    "radiobutton-checked-disabled" : "#7B7B7B",
	    "radiobutton-hovered-invalid" : "#F7EAEA",

	    "tooltip-error" : "#C82C2C",

	    "scrollbar-start" : "#474747",
	    "scrollbar-end" : "#404f41",
	    "scrollbar-slider-start" : "#3c5f3a",
	    "scrollbar-slider-end" : "#376435",

	    "button-border-disabled" : "#959595",
	    "button-start" : "#595959",
	    "button-end" : "#4b6856",
	    "button-disabled-start" : "#424242",
	    "button-disabled-end" : "#595959",
	    "button-hovered-start" : "#0e94dd",
	    "button-hovered-end" : "#0b71a8",
	    "button-focused" : "#0d87c9",

	    "border-invalid" : "#930000",

	    "input-start" : "#303030",
	    "input-end" : "#030303",
	    "input-focused-start" : "#2b3c25",
	    "input-focused-end" : "#415b39",
	    "input-focused-inner-invalid" : "#FF6B78",
	    "input-border-disabled" : "#9B9B9B",
	    "input-border-inner" : "white",

	    "toolbar-start" : "#303030",
	    "toolbar-end" : "#474747",

	    "window-border" : "#00204D",
	    "window-border-caption" : "#727272",
	    "window-caption-active-text" : "white",
	    "window-caption-active-start" : "#007024",
	    "window-caption-active-end" : "#003310",
	    "window-caption-inactive-start" : "#1a1a1a",
	    "window-caption-inactive-end" : "#171717",
	    "window-statusbar-background" : "#050505",

	    "tabview-start" : "#474747",
	    "tabview-end" : "#303030",
	    "tabview-inactive" : "#33363d",
	    "tabview-inactive-start" : "#171717",
	    "tabview-inactive-end" : "#474747",

	    "table-header-start" : "#E8E8E8",
	    "table-header-end" : "#B3B3B3",

	    "menu-start" : "#474747",
	    "menu-end" : "#303030",
	    "menubar-start" : "#474747",

	    "groupitem-start" : "#474747",
	    "groupitem-end" : "#303030",
	    "groupitem-text" : "white",
	    "virtual-row-layer-background-even" : "black",
	    "virtual-row-layer-background-odd" : "black"
	  }
	});