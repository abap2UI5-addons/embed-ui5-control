sap.ui.define(["sap/ui/core/UIComponent"], (UIComponent) => {
  "use strict";

  // An ordinary UI5 app - nothing in here knows about abap2UI5 except the
  // view, which places z2ui5.embed.Container controls.
  return UIComponent.extend("demo.host.Component", {
    metadata: {
      manifest: "json",
      // IAsyncContentCreation is UI5 1.89+. UI5 1.71, the floor this example
      // is tested on, stores interface names as plain strings and never looks
      // them up, so the entry does no harm there - and the rootView is
      // created asynchronously on every release all the same, through
      // "async": true in manifest.json
      interfaces: ["sap.ui.core.IAsyncContentCreation"],
    },
  });
});
