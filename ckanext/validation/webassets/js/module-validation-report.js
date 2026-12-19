"use strict";

ckan.module('validation-report', function (jQuery) {
  return {
    options: {
      report: null
    },
    initialize: function() {
      let element = document.getElementById('report')
      let report = this.options.report
      // (canada fork only): parse report into object
      if( typeof report != 'undefined' && report.length > 0 ){
        report = JSON.parse(report)
      }
      console.log('Report before rendering:', report);  // DEV
      console.log('Task time:', report.tasks[0].time);  // DEV
      console.log('Resource:', report.tasks[0].resource);  // DEV
      console.log('Version:', report.version);  // DEV
      frictionlessComponents.render(frictionlessComponents.Report, { report }, element)
      console.log('Report after rendering:', report);  // DEV
      console.log('Task time after:', report.tasks[0].time);  // DEV
      console.log('Resource after:', report.tasks[0].resource);  // DEV
      console.log('Version after:', report.version);  // DEV
    }
  }
});
