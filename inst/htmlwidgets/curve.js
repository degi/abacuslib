/**
 * HTMLWidgets binding for the legacy curve / abacus widget.
 * Initializes the baseline projection and renders the land cover conversion view.
 */
HTMLWidgets.widget({
  name: "curve",

  type: "output",

  /**
   * Widget factory creating an instance of the curve widget.
   * @param {HTMLElement} el - The DOM element hosting the widget.
   * @param {number} width - The initial width of the widget container.
   * @param {number} height - The initial height of the widget container.
   * @returns {Object} Widget instance with renderValue, resize, and updateValue methods.
   */
  factory: function (el, width, height) {
     const elementId = el.id;
     const chart_id = `${elementId}_ac_curve`;

    return {
      /**
       * Renders or updates widget data and UI components.
       * @param {Object} params - Widget parameters passed from R.
       */
      renderValue: function (params) {
        const abacus_data = params.data;
        if (abacus_data.version == 2) {
          const date1 = Array.isArray(abacus_data.project.date1)
            ? abacus_data.project.date1[0]
            : abacus_data.project.date1;
          const date2 = Array.isArray(abacus_data.project.date2)
            ? abacus_data.project.date2[0]
            : abacus_data.project.date2;
          abacus_data.project.date1 = parseDate(date1);
          abacus_data.project.date2 = parseDate(date2);
        }

        const n_iteration = Array.isArray(abacus_data.project.n_iteration)
          ? abacus_data.project.n_iteration[0]
          : abacus_data.project.n_iteration;
        // Calculate baseline projection from abacus data
        const baseline_projection = get_baseline_projection(
          abacus_data,
          n_iteration || 4
        );

        // Send serialized baseline projection back to Shiny
        this.updateValue(
          "baseline:js_to_df",
          JSON.stringify(baseline_projection)
        );

        el.innerHTML = "";
        const chart = document.createElement("div");
        chart.id = chart_id;
        el.appendChild(chart);

        // Render land cover conversion interface
        show_lc_conversion(
          chart_id,
          baseline_projection,
          this.updateValue,
          params.scenario,
          params.selected_iteration,
          params.selected_zone,
          params.selected_lc
        );
      },

      /**
       * Resizes the widget when the container dimensions change.
       * @param {number} width - New container width.
       * @param {number} height - New container height.
       */
      resize: function (width, height) {
        // The child SVG handles responsive sizing.
      },

      /**
       * Dispatches custom input events to Shiny when in Shiny mode.
       * @param {string} type - Event/input name suffix.
       * @param {*} data - Payload data sent to Shiny.
       */
      updateValue: function (type, data) {
        if (HTMLWidgets.shinyMode) {
          Shiny.setInputValue(elementId + "_" + type, data);
        }
      },
    };
  },
});
