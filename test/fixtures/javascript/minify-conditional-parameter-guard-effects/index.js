var events = [], _ = { clone: function(options) { events.push('clone'); return options; } };
export const obj = {
    create: function (model, options) {
        options = options ? _.clone(options) : {};
        if (!(model = this._prepareModel(model, options))) return false;
        if (!options.wait) this.add(model, options);
        var collection = this;
        var success = options.success;
        options.success = function (model, resp, options) {
            if (options.wait) collection.add(model, options);
            if (success) success(model, resp, options);
        };
        model.save(null, options);
        return model;
    },
};

var context = { _prepareModel: function(model, options) { events.push('prepare'); return model; }, add: function(model) { events.push('add'); } };
var model = { save: function(value, options) { events.push('save'); options.success(model, 'OK', options); } };
var options = { wait: false, success: function(model, response, options) { events.push('success:' + response); } };
console.log(obj.create.call(context, model, options) === model, events.join(','));
events.length = 0;
context._prepareModel = function() { events.push('reject'); return null; };
console.log(obj.create.call(context, model, options), events.join(','));
