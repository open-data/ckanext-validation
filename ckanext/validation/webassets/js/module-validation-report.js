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
      frictionlessComponents.render(frictionlessComponents.Report, { report }, element)
      // (canada fork only): handle generic errors
      if( typeof report != 'undefined' && typeof report.tasks != 'undefined' ){
        const isGeneralError = report.tasks.some(function(_task){
          return typeof _task.errors != 'undefined' && _task.errors.some(function(_error){
            return _error.type == 'general-error';
          });
        });
        element.classList.toggle('frictionless-general-error', isGeneralError);
      }
    }
  }
});
