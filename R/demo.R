.demo_abacus_data <- function() {
  data <- abacus(
    title = "abacuslib widget demo",
    description = "Illustrative data for the scenario editor.",
    date1 = as.Date("2000-01-01"),
    date2 = as.Date("2010-01-01"),
    landcover = data.frame(
      lc_id = c(1, 2),
      label = c("Forest", "Agriculture"),
      description = c("Forest cover", "Agricultural land"),
      color = c("#47602B", "#E09F3E")
    ),
    landcover_change = data.frame(
      zone_id = 0,
      lc1_id = c(1, 1, 2, 2),
      lc2_id = c(1, 2, 1, 2),
      area = c(70, 30, 10, 90)
    ),
    zone = data.frame(
      zone_id = 0,
      label = "All zones",
      description = "Unzoned example area"
    ),
    carbonstock = data.frame(
      lc_id = c(1, 2),
      c = c(200, 10)
    ),
    n_iteration = 3
  )
  data$landcover_change$iteration_id <- 0
  data$landcover_change$scenario_id <- 0
  data
}

#' Run the abacuslib scenario editor demo
#'
#' Launches a small Shiny app that demonstrates the \code{scenario_editor}
#' widget with illustrative data generated in memory.
#'
#' @param display.mode Character. Shiny display mode, one of \code{"normal"},
#'   \code{"showcase"}, or \code{"auto"}. Default \code{"normal"}.
#' @param port Integer. Port to use for the local server. Default NULL (auto).
#' @param launch.browser Logical. Whether to open a browser automatically.
#'   Default TRUE.
#'
#' @return Starts a Shiny app (invisibly).
#' @export
#'
#' @examples
#' if (interactive()) {
#'   run_demo()
#' }
run_demo <- function(display.mode = "normal",
                     port = NULL,
                     launch.browser = TRUE) {
  ui <- shiny::fluidPage(
    shiny::tags$h2("abacuslib scenario editor"),
    shiny::tags$p("Edit the land-cover transitions in this illustrative project."),
    scenario_editor_output("scenario_editor", height = "600px")
  )
  server <- function(input, output, session) {
    output$scenario_editor <- render_scenario_editor(
      scenario_editor(.demo_abacus_data())
    )
  }

  shiny::runApp(
    shiny::shinyApp(ui, server),
    display.mode = display.mode,
    port = port,
    launch.browser = launch.browser
  )
}

