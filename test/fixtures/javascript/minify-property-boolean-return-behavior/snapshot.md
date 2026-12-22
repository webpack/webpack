## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,18] ,[18,19] name[20,23] )[23,24] {[25,26] var[28,31] name[32,37] =[38,39] name[40,46] [[46,47] name[47,50] ][50,51] ;[51,52] return[54,60] delete[61,67] name[68,73] ;[73,74] }[75,76] const[77,82] name[83,89] =[90,91] name[92,98] .[98,99] name[99,113] ([113,114] {[114,115] }[115,116] ,[116,117] string[118,123|119,122]="key" ,[123,124] {[125,126] name[128,131] :[131,132] function[133,141] name[142,150] ([150,151] )[151,152] {[153,154] name[157,164] .[164,165] name[165,168] ([168,169] string[169,174|170,173]="get" ,[174,175] name[176,184] .[184,185] name[185,191] ==/!=/===/!==[192,195] name[196,198] )[198,199] ;[199,200] return[203,209] num[210,211] ;[211,212] }[214,215] }[216,217] )[217,218] ;[218,219] name[220,227] .[227,228] name[228,231] ([231,232] name[232,234] ([234,235] name[235,241] ,[241,242] {[243,244] name[245,253] ([253,254] )[254,255] {[256,257] name[258,265] .[265,266] name[266,269] ([269,270] string[270,275|271,274]="key" )[275,276] ;[276,277] return[278,284] string[285,290|286,289]="key" ;[290,291] }[292,293] }[294,295] )[295,296] )[296,297] ;[297,298] try[299,302] {[303,304] name[305,307] ([307,308] null[308,312] ,[312,313] string[314,319|315,318]="key" )[319,320] ;[320,321] }[322,323] catch[324,329] ([330,331] name[331,336] )[336,337] {[338,339] name[340,347] .[347,348] name[348,351] ([351,352] name[352,357] .[357,358] name[358,362] )[362,363] ;[363,364] }[365,366] end=367
```

## parses: tree

```
Program[0,367] sourceType="script"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,11] name="f0"
    params[0]: Identifier[12,18] name="object"
    params[1]: Identifier[20,23] name="key"
    body: BlockStatement[25,76]
      body[0]: VariableDeclaration[28,52] kind="var"
        declarations: VariableDeclarator[32,51]
          id: Identifier[32,37] name="value"
          init: MemberExpression[40,51] computed
            object: Identifier[40,46] name="object"
            property: Identifier[47,50] name="key"
      body[1]: ReturnStatement[54,74]
        argument: UnaryExpression[61,73] prefix operator="delete"
          argument: Identifier[68,73] name="value"
  body[1]: VariableDeclaration[77,219] kind="const"
    declarations: VariableDeclarator[83,218]
      id: Identifier[83,89] name="object"
      init: CallExpression[92,218]
        callee: MemberExpression[92,113]
          object: Identifier[92,98] name="Object"
          property: Identifier[99,113] name="defineProperty"
        arguments[0]: ObjectExpression[114,116]
        arguments[1]: Literal[118,123] value="key" raw="\"key\""
        arguments[2]: ObjectExpression[125,217]
          properties: Property[128,215] kind="init"
            key: Identifier[128,131] name="get"
            value: FunctionExpression[133,215]
              id: Identifier[142,150] name="getValue"
              body: BlockStatement[153,215]
                body[0]: ExpressionStatement[157,200]
                  expression: CallExpression[157,199]
                    callee: MemberExpression[157,168]
                      object: Identifier[157,164] name="console"
                      property: Identifier[165,168] name="log"
                    arguments[0]: Literal[169,174] value="get" raw="\"get\""
                    arguments[1]: BinaryExpression[176,198] operator="==="
                      left: MemberExpression[176,191]
                        object: Identifier[176,184] name="getValue"
                        property: Identifier[185,191] name="caller"
                      right: Identifier[196,198] name="f0"
                body[1]: ReturnStatement[203,212]
                  argument: Literal[210,211] value=7 raw="7"
  body[2]: ExpressionStatement[220,298]
    expression: CallExpression[220,297]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments: CallExpression[232,296]
        callee: Identifier[232,234] name="f0"
        arguments[0]: Identifier[235,241] name="object"
        arguments[1]: ObjectExpression[243,295]
          properties: Property[245,293] method kind="init"
            key: Identifier[245,253] name="toString"
            value: FunctionExpression[253,293]
              body: BlockStatement[256,293]
                body[0]: ExpressionStatement[258,277]
                  expression: CallExpression[258,276]
                    callee: MemberExpression[258,269]
                      object: Identifier[258,265] name="console"
                      property: Identifier[266,269] name="log"
                    arguments: Literal[270,275] value="key" raw="\"key\""
                body[1]: ReturnStatement[278,291]
                  argument: Literal[285,290] value="key" raw="\"key\""
  body[3]: TryStatement[299,366]
    block: BlockStatement[303,323]
      body: ExpressionStatement[305,321]
        expression: CallExpression[305,320]
          callee: Identifier[305,307] name="f0"
          arguments[0]: Literal[308,312] raw="null"
          arguments[1]: Literal[314,319] value="key" raw="\"key\""
    handler: CatchClause[324,366]
      param: Identifier[331,336] name="error"
      body: BlockStatement[338,366]
        body: ExpressionStatement[340,364]
          expression: CallExpression[340,363]
            callee: MemberExpression[340,351]
              object: Identifier[340,347] name="console"
              property: Identifier[348,351] name="log"
            arguments: MemberExpression[352,362]
              object: Identifier[352,357] name="error"
              property: Identifier[358,362] name="name"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (3:8)
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
function f0(object,key){return object[key],!1}const object=Object.defineProperty({},"key",{get:function getValue(){return console.log("get",getValue.caller===f0),7}});console.log(f0(object,{toString:()=>(console.log("key"),"key")}));try{f0(null,"key")}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
function f0(object,key){var value=object[key];return delete value}const object=Object.defineProperty({},"key",{get:function getValue(){console.log("get",getValue.caller===f0);return 7}});console.log(f0(object,{toString(){console.log("key");return"key"}}));try{f0(null,"key")}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"collapse_vars":true,"comparisons":true,"conditionals":true,"dead_code":true,"evaluate":true,"hoist_funs":true,"if_return":true,"join_vars":true,"keep_fargs":true,"loops":true,"properties":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false}: code

```
function f0(object,key){return object[key],!1}const object=Object.defineProperty({},"key",{get:function getValue(){return console.log("get",getValue.caller===f0),7}});console.log(f0(object,{toString:()=>(console.log("key"),"key")}));try{f0(null,"key")}catch(error){console.log(error.name)}
```
