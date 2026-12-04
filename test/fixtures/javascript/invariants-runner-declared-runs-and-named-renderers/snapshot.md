## tokenizes: tokens

```
comment[0,4|2,4|0,2]// name[5,6] =[7,8] function[9,17] name[18,21] ([21,22] name[22,25] )[25,26] {[27,28] return[30,36] name[37,40] ;[40,41] }[42,43] ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[5,44]
    expression: AssignmentExpression[5,43] operator="="
      left: Identifier[5,6] name="x"
      right: FunctionExpression[9,43]
        id: Identifier[18,21] name="foo"
        params: Identifier[22,25] name="bar"
        body: BlockStatement[27,43]
          body: ReturnStatement[30,41]
            argument: Identifier[37,40] name="bar"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
x=function foo(bar){return bar};
```

## prints {"mode":"minify","compress":{},"mangle":{},"keep_fnames":{"regexp":"^foo$"}}: code

```
x=function foo(r){return r};
```

## prints {"print":"jsMinify","compress":{},"mangle":{}}: code

```
x=function(r){return r};
```

## prints {"mode":"minify","visit":{"types":["Identifier"],"fields":["name"],"exit":false}}: code

```
x=function foo(bar){return bar};
```

## prints {"mode":"minify","visit":{"types":["Identifier"],"fields":["name"],"exit":false}}: visits

```
Identifier[5,6] name="x"
Identifier[18,21] name="foo"
Identifier[22,25] name="bar"
Identifier[37,40] name="bar"
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":{"regexp":"c"}},"sourceMap":"index.js.map"}}: code

```
x=function(r){return r};
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":{"regexp":"c"}},"sourceMap":"index.js.map"}}: minimizer

```
{"map":{"version":3,"file":"index.js","sources":["index.js"],"sourcesContent":["// c\nx = function foo(bar) {\n\treturn bar;\n};"],"names":["x","bar"],"mappings":"AACAA,EAAI,SAAaC,GAChB,OAAOA"},"extractedComments":["// c"]}
```

## parses {"options":{"sourceType":"module"},"visit":true}: estree

```
Program[0,44](body=[ExpressionStatement[5,44](expression=AssignmentExpression[5,43](operator="=" left=Identifier[5,6](name="x") right=FunctionExpression[9,43](id=Identifier[18,21](name="foo") expression=false generator=false async=false params=[Identifier[22,25](name="bar")] body=BlockStatement[27,43](body=[ReturnStatement[30,41](argument=Identifier[37,40](name="bar"))]))))] sourceType="module")
```

## parses {"options":{"sourceType":"module"},"visit":true}: callbacks

```
comment[0,4|2,4|0,2]// name[5,6] =[7,8] function[9,17] name[18,21] ([21,22] name[22,25] )[25,26] {[27,28] return[30,36] name[37,40] ;[40,41] }[42,43] ;[43,44] eof[44,44]
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,44] sourceType="script"
  body: ExpressionStatement[5,44]
    expression: AssignmentExpression[5,43] operator="="
      left: Identifier[5,6] name="x"
      right: FunctionExpression[9,43]
        id: Identifier[18,21] name="foo"
        params: Identifier[22,25] name="bar"
        body: BlockStatement[27,43]
          body: ReturnStatement[30,41]
            argument: Identifier[37,40] name="bar"
```

## parses {"entry":"tokenizer","options":{"sourceType":"script"}}: tokens

```
comment[0,4|2,4|0,2]// name[5,6] =[7,8] function[9,17] name[18,21] ([21,22] name[22,25] )[25,26] {[27,28] return[30,36] name[37,40] ;[40,41] }[42,43] ;[43,44] end=44
```

## parses {"entry":"SourceProcessor"}: visits

```
Program[0,44] ExpressionStatement[5,44] AssignmentExpression[5,43] Identifier(x)[5,6] /Identifier FunctionExpression[9,43] Identifier(foo)[18,21] /Identifier Identifier(bar)[22,25] /Identifier BlockStatement[27,43] ReturnStatement[30,41] Identifier(bar)[37,40] /Identifier /ReturnStatement /BlockStatement /FunctionExpression /AssignmentExpression /ExpressionStatement /Program
```

## parses {"entry":"parseProgram","pos":5,"options":{"sourceType":"script"},"fields":["name","childCount","flag:generator"]}: tree

```
Program[5,44] sourceType="script"
  body: ExpressionStatement[5,44]
    expression: AssignmentExpression[5,43] operator="="
      left: Identifier[5,6] name="x"
      right: FunctionExpression[9,43]
        id: Identifier[18,21] name="foo"
        params: Identifier[22,25] name="bar"
        body: BlockStatement[27,43]
          body: ReturnStatement[30,41]
            argument: Identifier[37,40] name="bar"
```

## parses {"entry":"parseProgram","pos":5,"options":{"sourceType":"script"},"fields":["name","childCount","flag:generator"]}: fields

```
Program[5,44] name="" childCount=1 flag:generator=false
  ExpressionStatement[5,44] name="" childCount=1 flag:generator=false
    AssignmentExpression[5,43] name="" childCount=2 flag:generator=false
      Identifier[5,6] name="x" childCount=0 flag:generator=false
      FunctionExpression[9,43] name="" childCount=3 flag:generator=false
        Identifier[18,21] name="foo" childCount=0 flag:generator=false
        Identifier[22,25] name="bar" childCount=0 flag:generator=false
        BlockStatement[27,43] name="" childCount=1 flag:generator=false
          ReturnStatement[30,41] name="" childCount=1 flag:generator=false
            Identifier[37,40] name="bar" childCount=0 flag:generator=false
```

## parses {"entry":"SourceProcessor","visit":{"types":["Identifier","FunctionExpression"],"fields":["name","parent"],"at":[{"type":"FunctionExpression","on":"exit","do":"stop"}]}}: visits

```
Identifier[5,6] name="x" parent="AssignmentExpression"
/Identifier
FunctionExpression[9,43] name="" parent="AssignmentExpression"
Identifier[18,21] name="foo" parent="FunctionExpression"
/Identifier
Identifier[22,25] name="bar" parent="FunctionExpression"
/Identifier
Identifier[37,40] name="bar" parent="ReturnStatement"
/Identifier
/FunctionExpression !stop
```
