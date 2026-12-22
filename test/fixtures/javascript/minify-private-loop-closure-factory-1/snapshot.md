## tokenizes: tokens

```
([9,10] function[10,18] ([18,19] )[19,20] {[21,22] var[35,38] name[39,40] ,[40,41] name[42,43] =[44,45] {[46,47] }[47,48] ;[48,49] function[62,70] name[71,79] ([79,80] name[80,81] )[81,82] {[83,84] return[101,107] function[108,116] ([116,117] )[117,118] {[119,120] name[141,148] .[148,149] name[149,152] ([152,153] name[153,154] )[154,155] ;[155,156] }[173,174] ;[174,175] }[188,189] for[202,205] ([206,207] name[207,208] in[209,211] {[212,213] name[214,215] :[215,216] num[217,218] ,[218,219] name[220,221] :[221,222] num[223,224] ,[224,225] name[226,227] :[227,228] num[229,230] }[231,232] )[232,233] name[250,251] [[251,252] name[252,253] ][253,254] =[255,256] name[257,265] ([265,266] name[266,267] )[267,268] ;[268,269] for[282,285] ([286,287] name[287,288] in[289,291] name[292,293] )[293,294] name[311,312] [[312,313] name[313,314] ][314,315] ([315,316] )[316,317] ;[317,318] }[327,328] )[328,329] ([329,330] )[330,331] ;[331,332] end=337
```

## parses: tree

```
Program[0,337] sourceType="module"
  body: ExpressionStatement[9,332]
    expression: CallExpression[9,331]
      callee: FunctionExpression[10,328]
        body: BlockStatement[21,328]
          body[0]: VariableDeclaration[35,49] kind="var"
            declarations[0]: VariableDeclarator[39,40]
              id: Identifier[39,40] name="i"
            declarations[1]: VariableDeclarator[42,48]
              id: Identifier[42,43] name="o"
              init: ObjectExpression[46,48]
          body[1]: FunctionDeclaration[62,189]
            id: Identifier[71,79] name="createFn"
            params: Identifier[80,81] name="j"
            body: BlockStatement[83,189]
              body: ReturnStatement[101,175]
                argument: FunctionExpression[108,174]
                  body: BlockStatement[119,174]
                    body: ExpressionStatement[141,156]
                      expression: CallExpression[141,155]
                        callee: MemberExpression[141,152]
                          object: Identifier[141,148] name="console"
                          property: Identifier[149,152] name="log"
                        arguments: Identifier[153,154] name="j"
          body[2]: ForInStatement[202,269]
            left: Identifier[207,208] name="i"
            right: ObjectExpression[212,232]
              properties[0]: Property[214,218] kind="init"
                key: Identifier[214,215] name="a"
                value: Literal[217,218] value=1 raw="1"
              properties[1]: Property[220,224] kind="init"
                key: Identifier[220,221] name="b"
                value: Literal[223,224] value=2 raw="2"
              properties[2]: Property[226,230] kind="init"
                key: Identifier[226,227] name="c"
                value: Literal[229,230] value=3 raw="3"
            body: ExpressionStatement[250,269]
              expression: AssignmentExpression[250,268] operator="="
                left: MemberExpression[250,254] computed
                  object: Identifier[250,251] name="o"
                  property: Identifier[252,253] name="i"
                right: CallExpression[257,268]
                  callee: Identifier[257,265] name="createFn"
                  arguments: Identifier[266,267] name="i"
          body[3]: ForInStatement[282,318]
            left: Identifier[287,288] name="i"
            right: Identifier[292,293] name="o"
            body: ExpressionStatement[311,318]
              expression: CallExpression[311,317]
                callee: MemberExpression[311,315] computed
                  object: Identifier[311,312] name="o"
                  property: Identifier[313,314] name="i"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var i, o = {};
    function createFn(j) {
      return function () {
        console.log(j);
      };
    }
    for (i in { a: 1, b: 2, c: 3 }) o[i] = createFn(i);
    for (i in o) o[i]();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var i,o={};function createFn(j){return function(){console.log(j)}}for(i in{a:1,b:2,c:3})o[i]=createFn(i);for(i in o)o[i]()})();
```

## prints {"compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true},"mangle":false,"mode":"minify"}: code

```
!function(){var i,o={};for(i in{a:1,b:2,c:3})o[i]=function(j){return function(){console.log(j)}}(i);for(i in o)o[i]()}();
```

## prints {"mode":"copy"}: code

```

        (function() {
            var i, o = {};
            function createFn(j) {
                return function() {
                    console.log(j);
                };
            }
            for (i in { a: 1, b: 2, c: 3 })
                o[i] = createFn(i);
            for (i in o)
                o[i]();
        })();
    
```
