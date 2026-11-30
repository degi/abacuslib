# abacuslib

`abacuslib` provides R data helpers and HTML widgets for REDD Abacus land-cover
projections, intervention scenarios, and abatement-cost analysis.

## Installation

Install the package from GitHub:

```r
remotes::install_github("degi/abacuslib")
```

## Widgets

Use `abacost_curve()` to render an abatement-cost curve from a data frame with
`label`, `legend`, `x`, and `y` columns:

```r
library(abacuslib)

abacost_curve(curve_data())
```

`curve_data()` returns a small illustrative dataset bundled with the package.

Use `scenario_editor()` to create an editable land-cover transition widget, or
`lc_area_chart()` to display projected land-cover areas. Create project data
with `abacus()` or load a supported legacy file with `read.abacus()`.

To try the scenario-editor application with illustrative data:

```r
run_demo()
```

## Shiny

Each widget has matching Shiny output and render functions. For example:

```r
ui <- shiny::fluidPage(
  abacost_curveOutput("curve")
)

server <- function(input, output, session) {
  output$curve <- renderAbacostCurve(abacost_curve(curve_data()))
}

shiny::shinyApp(ui, server)
```

See the function help pages for widget arguments and the `run_demo()` function
for a complete scenario-editor example.
