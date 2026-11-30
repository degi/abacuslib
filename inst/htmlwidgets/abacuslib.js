HTMLWidgets.widget({
  name: "abacuslib",

  type: "output",

  factory: function (el, width, height) {
    const elementId = el.id;
    const chart_id = `${elementId}_luchart`;

    return {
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
        const baseline_projection = get_baseline_projection(
          abacus_data,
          n_iteration || 4
        );
        this.updateValue(
          "baseline:js_to_df",
          JSON.stringify(baseline_projection)
        );

        el.innerHTML = "";
        const chart = document.createElement("div");
        chart.id = chart_id;
        el.appendChild(chart);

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

      resize: function (width, height) {
        // The child SVG handles responsive sizing.
      },

      updateValue: function (type, data) {
        if (HTMLWidgets.shinyMode) {
          Shiny.setInputValue(elementId + "_" + type, data);
        }
      },
    };
  },
});
