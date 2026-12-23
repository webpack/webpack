## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] {[19,20] name[25,31] :[31,32] function[33,41] ([42,43] name[43,48] ,[48,49] name[50,57] )[57,58] {[59,60] name[69,76] =[77,78] name[79,86] ?[87,88] name[89,90] .[90,91] name[91,96] ([96,97] name[97,104] )[104,105] :[106,107] {[108,109] }[109,110] ;[110,111] if[120,122] ([123,124] !/~[124,125] ([125,126] name[126,131] =[132,133] this[134,138] .[138,139] name[139,152] ([152,153] name[153,158] ,[158,159] name[160,167] )[167,168] )[168,169] )[169,170] return[171,177] false[178,183] ;[183,184] if[193,195] ([196,197] !/~[197,198] name[198,205] .[205,206] name[206,210] )[210,211] this[212,216] .[216,217] name[217,220] ([220,221] name[221,226] ,[226,227] name[228,235] )[235,236] ;[236,237] var[246,249] name[250,260] =[261,262] this[263,267] ;[267,268] var[277,280] name[281,288] =[289,290] name[291,298] .[298,299] name[299,306] ;[306,307] name[316,323] .[323,324] name[324,331] =[332,333] function[334,342] ([343,344] name[344,349] ,[349,350] name[351,355] ,[355,356] name[357,364] )[364,365] {[366,367] if[380,382] ([383,384] name[384,391] .[391,392] name[392,396] )[396,397] name[398,408] .[408,409] name[409,412] ([412,413] name[413,418] ,[418,419] name[420,427] )[427,428] ;[428,429] if[442,444] ([445,446] name[446,453] )[453,454] name[455,462] ([462,463] name[463,468] ,[468,469] name[470,474] ,[474,475] name[476,483] )[483,484] ;[484,485] }[494,495] ;[495,496] name[505,510] .[510,511] name[511,515] ([515,516] null[516,520] ,[520,521] name[522,529] )[529,530] ;[530,531] return[540,546] name[547,552] ;[552,553] }[558,559] ,[559,560] }[561,562] ;[562,563] end=564
```

## parses: tree

```
Program[0,564] sourceType="module"
  body: ExportNamedDeclaration[0,563]
    declaration: VariableDeclaration[7,563] kind="const"
      declarations: VariableDeclarator[13,562]
        id: Identifier[13,16] name="obj"
        init: ObjectExpression[19,562]
          properties: Property[25,559] kind="init"
            key: Identifier[25,31] name="create"
            value: FunctionExpression[33,559]
              params[0]: Identifier[43,48] name="model"
              params[1]: Identifier[50,57] name="options"
              body: BlockStatement[59,559]
                body[0]: ExpressionStatement[69,111]
                  expression: AssignmentExpression[69,110] operator="="
                    left: Identifier[69,76] name="options"
                    right: ConditionalExpression[79,110]
                      test: Identifier[79,86] name="options"
                      consequent: CallExpression[89,105]
                        callee: MemberExpression[89,96]
                          object: Identifier[89,90] name="_"
                          property: Identifier[91,96] name="clone"
                        arguments: Identifier[97,104] name="options"
                      alternate: ObjectExpression[108,110]
                body[1]: IfStatement[120,184]
                  test: UnaryExpression[124,169] prefix operator="!"
                    argument: AssignmentExpression[126,168] operator="="
                      left: Identifier[126,131] name="model"
                      right: CallExpression[134,168]
                        callee: MemberExpression[134,152]
                          object: ThisExpression[134,138]
                          property: Identifier[139,152] name="_prepareModel"
                        arguments[0]: Identifier[153,158] name="model"
                        arguments[1]: Identifier[160,167] name="options"
                  consequent: ReturnStatement[171,184]
                    argument: Literal[178,183] value=false raw="false"
                body[2]: IfStatement[193,237]
                  test: UnaryExpression[197,210] prefix operator="!"
                    argument: MemberExpression[198,210]
                      object: Identifier[198,205] name="options"
                      property: Identifier[206,210] name="wait"
                  consequent: ExpressionStatement[212,237]
                    expression: CallExpression[212,236]
                      callee: MemberExpression[212,220]
                        object: ThisExpression[212,216]
                        property: Identifier[217,220] name="add"
                      arguments[0]: Identifier[221,226] name="model"
                      arguments[1]: Identifier[228,235] name="options"
                body[3]: VariableDeclaration[246,268] kind="var"
                  declarations: VariableDeclarator[250,267]
                    id: Identifier[250,260] name="collection"
                    init: ThisExpression[263,267]
                body[4]: VariableDeclaration[277,307] kind="var"
                  declarations: VariableDeclarator[281,306]
                    id: Identifier[281,288] name="success"
                    init: MemberExpression[291,306]
                      object: Identifier[291,298] name="options"
                      property: Identifier[299,306] name="success"
                body[5]: ExpressionStatement[316,496]
                  expression: AssignmentExpression[316,495] operator="="
                    left: MemberExpression[316,331]
                      object: Identifier[316,323] name="options"
                      property: Identifier[324,331] name="success"
                    right: FunctionExpression[334,495]
                      params[0]: Identifier[344,349] name="model"
                      params[1]: Identifier[351,355] name="resp"
                      params[2]: Identifier[357,364] name="options"
                      body: BlockStatement[366,495]
                        body[0]: IfStatement[380,429]
                          test: MemberExpression[384,396]
                            object: Identifier[384,391] name="options"
                            property: Identifier[392,396] name="wait"
                          consequent: ExpressionStatement[398,429]
                            expression: CallExpression[398,428]
                              callee: MemberExpression[398,412]
                                object: Identifier[398,408] name="collection"
                                property: Identifier[409,412] name="add"
                              arguments[0]: Identifier[413,418] name="model"
                              arguments[1]: Identifier[420,427] name="options"
                        body[1]: IfStatement[442,485]
                          test: Identifier[446,453] name="success"
                          consequent: ExpressionStatement[455,485]
                            expression: CallExpression[455,484]
                              callee: Identifier[455,462] name="success"
                              arguments[0]: Identifier[463,468] name="model"
                              arguments[1]: Identifier[470,474] name="resp"
                              arguments[2]: Identifier[476,483] name="options"
                body[6]: ExpressionStatement[505,531]
                  expression: CallExpression[505,530]
                    callee: MemberExpression[505,515]
                      object: Identifier[505,510] name="model"
                      property: Identifier[511,515] name="save"
                    arguments[0]: Literal[516,520] raw="null"
                    arguments[1]: Identifier[522,529] name="options"
                body[7]: ReturnStatement[540,553]
                  argument: Identifier[547,552] name="model"
```

## prints {"mode":"beautify"}: code

```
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
```

## prints {"mode":"minify"}: code

```
export const obj={create:function(model,options){options=options?_.clone(options):{};if(!(model=this._prepareModel(model,options)))return false;if(!options.wait)this.add(model,options);var collection=this;var success=options.success;options.success=function(model,resp,options){if(options.wait)collection.add(model,options);if(success)success(model,resp,options)};model.save(null,options);return model}};
```

## prints {"compress":{"defaults":true,"passes":10},"mangle":false,"module":true,"mode":"minify"}: code

```
export const obj={create:function(model,options){if(options=options?_.clone(options):{},!(model=this._prepareModel(model,options)))return!1;options.wait||this.add(model,options);var collection=this,success=options.success;return options.success=function(model,resp,options){options.wait&&collection.add(model,options),success&&success(model,resp,options)},model.save(null,options),model}};
```

## prints {"mode":"copy"}: code

```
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

```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
export const obj={create:function(model,options){if(options=options?_.clone(options):{},!(model=this._prepareModel(model,options)))return!1;options.wait||this.add(model,options);var collection=this,success=options.success;return options.success=function(model,resp,options){options.wait&&collection.add(model,options),success&&success(model,resp,options)},model.save(null,options),model}};
```
