#' Marginal abatement cost curve (legacy prototype)
#'
#' @param data Data passed to the legacy curve widget.
#' @param setting Optional display settings for the legacy widget.
#' @param width Widget width in CSS units or pixels.
#' @param height Widget height in CSS units or pixels.
#' @param elementId Optional HTML element ID.
#'
#' @import htmlwidgets
#'
#' @export
legacy_abacost_curve <- function(data,
                                 setting = NULL,
                                 width = NULL,
                                 height = NULL,
                                 elementId = NULL) {
  x <- list(
    data = jsonlite::toJSON(data, force = TRUE),
    setting = jsonlite::toJSON(setting, force = TRUE)
  )
  htmlwidgets::createWidget(
    name = "curve",
    x,
    width = width,
    height = height,
    package = "abacuslib",
    elementId = elementId
  )
}

if (!exists("abacost_curve", mode = "function")) {
  abacost_curve <- legacy_abacost_curve
}

#' Shiny bindings for legacy curve
#'
#' @param outputId Shiny output variable name.
#' @param width,height Widget dimensions in CSS units or pixels.
#'
#' @name curve-shiny
#' @import htmlwidgets
#'
#' @export
legacy_abacost_curve_output <- function(outputId,
                                        width = "100%",
                                        height = "400px") {
  htmlwidgets::shinyWidgetOutput(outputId, "curve", width, height, package = "abacuslib")
}

#' @rdname curve-shiny
#' @param expr An expression that generates a legacy curve widget.
#' @param env Environment in which to evaluate \code{expr}.
#' @param quoted Whether \code{expr} is already quoted.
#' @export
render_legacy_abacost_curve <- function(expr,
                                        env = parent.frame(),
                                        quoted = FALSE) {
  if (!quoted) {
    expr <- substitute(expr)
  }
  htmlwidgets::shinyRenderWidget(
    expr,
    legacy_abacost_curve_output,
    env,
    quoted = TRUE
  )
}

if (!exists("abacost_curve_output", mode = "function")) {
  abacost_curve_output <- legacy_abacost_curve_output
}
