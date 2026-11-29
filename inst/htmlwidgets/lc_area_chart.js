/**
 * HTMLWidgets binding for the Land Cover Area Chart.
 * Displays observed and projected land cover areas as a stacked area streamgraph or time series.
 */
HTMLWidgets.widget({
  name: "lc_area_chart",

  type: "output",

  /**
   * Factory function initializing the widget instance.
   * @param {HTMLElement} el - The DOM container element.
   * @param {number} width - Container width in pixels.
   * @param {number} height - Container height in pixels.
   * @returns {Object} Widget instance with renderValue and resize handlers.
   */
  factory: function (el, width, height) {
    el.classList.add("lc_area_chart");
    el.classList.add("lc_projection_chart");
    let currentParams = null;
    let currentWidth = width || el.clientWidth || 700;
    let currentHeight = height || el.clientHeight || 280;

    /**
     * Sends custom event data back to Shiny input bindings.
     * @param {string} type - Event identifier suffix.
     * @param {*} data - Payload data.
     */
    const updateValue = function (type, data) {
      if (HTMLWidgets.shinyMode) {
        Shiny.setInputValue(el.id + "_" + type, data);
      }
    };

    return {
      /**
       * Renders the land cover area chart using provided parameters.
       * @param {Object} params - Data and options passed from R.
       */
      renderValue: function (params) {
        currentParams = params;
        const data = typeof params.data === "string"
          ? JSON.parse(params.data)
          : params.data;
        const scenario = typeof params.scenario === "string"
          ? JSON.parse(params.scenario)
          : params.scenario;
        currentWidth = el.clientWidth || width || currentWidth;
        currentHeight = el.clientHeight || height || currentHeight;
        el.innerHTML = "";
        render_lc_area_chart(
          el,
          data,
          scenario,
          params.selected_iteration,
          params.selected_zone,
          params.show_period_selection,
          currentWidth,
          updateValue,
          currentHeight
        );

        // Expose in-place view updater so Shiny custom messages can switch
        // period/zone without triggering a full R re-render.
        el._abacus_set_view = function(iteration, zone) {
          if (!currentParams) return;
          const iter = (typeof iteration !== "undefined" && iteration !== null) ? Number(iteration) : currentParams.selected_iteration;
          const zn   = (typeof zone !== "undefined" && zone !== null)      ? Number(zone)      : currentParams.selected_zone;

          const zone_changed = zn !== currentParams.selected_zone;
          currentParams.selected_iteration = iter;
          currentParams.selected_zone = zn;

          // If zone didn't change and in-place period selector is available, update instantly!
          if (!zone_changed && el._abacus_set_period) {
            el._abacus_set_period(iter);
            return;
          }

          const d = typeof currentParams.data === "string"
            ? JSON.parse(currentParams.data)
            : currentParams.data;
          const sc = typeof currentParams.scenario === "string"
            ? JSON.parse(currentParams.scenario)
            : currentParams.scenario;
          el.innerHTML = "";
          render_lc_area_chart(
            el, d, sc, iter, zn,
            currentParams.show_period_selection,
            el.clientWidth || currentWidth,
            updateValue,
            el.clientHeight || currentHeight
          );
        };

        // Register custom message handler once per element (Shiny mode only)
        if (HTMLWidgets.shinyMode) {
          if (!window._abacus_lc_msg_registered) window._abacus_lc_msg_registered = {};
          if (!window._abacus_lc_msg_registered[el.id]) {
            window._abacus_lc_msg_registered[el.id] = true;
            Shiny.addCustomMessageHandler("set_view_" + el.id, function(msg) {
              if (el._abacus_set_view) el._abacus_set_view(msg.iteration, msg.zone);
            });
          }
        }
      },

      /**
       * Re-renders the chart dynamically upon container resize.
       * @param {number} newWidth - Updated container width.
       * @param {number} newHeight - Updated container height.
       */
      resize: function (newWidth, newHeight) {
        if (!currentParams) return;
        currentWidth = newWidth || el.clientWidth || currentWidth;
        currentHeight = newHeight || el.clientHeight || currentHeight;
        const data = typeof currentParams.data === "string"
          ? JSON.parse(currentParams.data)
          : currentParams.data;
        const scenario = typeof currentParams.scenario === "string"
          ? JSON.parse(currentParams.scenario)
          : currentParams.scenario;
        el.innerHTML = "";
        render_lc_area_chart(
          el,
          data,
          scenario,
          currentParams.selected_iteration,
          currentParams.selected_zone,
          currentParams.show_period_selection,
          currentWidth,
          updateValue,
          currentHeight
        );
      },
    };
  },
});
