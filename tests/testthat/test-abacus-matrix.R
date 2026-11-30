test_that("as.matrix selects the requested zone, iteration, and scenario", {
  project <- structure(
    list(
      project_list = list(
        list(
          landcover_change = data.frame(
            zone_id = c(0, 0, 0, 1, 0),
            lc1_id = c(1, 1, 1, 1, 1),
            lc2_id = c(1, 2, 1, 2, 2),
            area = c(10, 20, 99, 50, 99),
            iteration_id = c(0, 0, 1, 0, 0),
            scenario_id = c(0, 0, 1, 0, 1)
          )
        )
      )
    ),
    class = "abacus"
  )

  expected <- matrix(
    c(10, 20),
    nrow = 1,
    dimnames = list("1", c("1", "2"))
  )
  expect_equal(
    as.matrix(project, zone_id = 0, iteration = 0, scenario_id = 0),
    expected
  )
  expect_equal(
    as.matrix(project, zone_id = 0, iteration = 1, scenario_id = 1),
    matrix(99, nrow = 1, dimnames = list("1", "1"))
  )
  expect_equal(
    as.matrix(project, zone_id = 2, iteration = 0, scenario_id = 0),
    matrix(numeric(), nrow = 0, ncol = 0)
  )
})

test_that("as.matrix supports current-format Abacus objects", {
  project <- abacus(
    landcover = data.frame(lc_id = 1, label = "Forest", description = "Forest"),
    landcover_change = data.frame(
      zone_id = 0,
      lc1_id = 1,
      lc2_id = 1,
      area = 12
    )
  )

  expect_equal(
    as.matrix(project),
    matrix(12, nrow = 1, dimnames = list("1", "1"))
  )
})

test_that("abacost_curve normalizes scalar font sizes and rejects vectors", {
  widget <- abacost_curve(curve_data(), font_size = 12)

  expect_equal(widget$x$options$font_size, "12px")
  expect_error(
    abacost_curve(curve_data(), font_size = c(12, 14)),
    "single values"
  )
})

test_that("the legacy curve widget has its declared dependencies", {
  dependencies <- htmlwidgets:::getDependency("curve", package = "abacuslib")
  dependency_names <- vapply(dependencies, `[[`, character(1), "name")

  expect_true("reddabacus" %in% dependency_names)
})

test_that("the demo data can be used to create the scenario editor", {
  demo_data <- .demo_abacus_data()

  expect_equal(
    as.matrix(demo_data),
    matrix(
      c(70, 30, 10, 90),
      nrow = 2,
      byrow = TRUE,
      dimnames = list(c("1", "2"), c("1", "2"))
    )
  )
  expect_s3_class(scenario_editor(demo_data), "htmlwidget")
})
