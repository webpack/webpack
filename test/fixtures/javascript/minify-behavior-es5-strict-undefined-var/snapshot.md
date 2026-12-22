## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- string[78,90|79,89]="use strict" ;[90,91] var[92,95] name[96,105] =[106,107] num[108,109] ;[109,110] name[111,118] .[118,119] name[119,122] ([122,123] string[123,128|124,127]="ran" ,[128,129] name[130,139] )[139,140] ;[140,141] end=142
```

## parses: tree

```
Program[0,142] sourceType="script"
  body[0]: ExpressionStatement[78,91] directive="use strict"
    expression: Literal[78,90] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[92,110] kind="var"
    declarations: VariableDeclarator[96,109]
      id: Identifier[96,105] name="undefined"
      init: Literal[108,109] value=1 raw="1"
  body[2]: ExpressionStatement[111,141]
    expression: CallExpression[111,140]
      callee: MemberExpression[111,122]
        object: Identifier[111,118] name="console"
        property: Identifier[119,122] name="log"
      arguments[0]: Literal[123,128] value="ran" raw="\"ran\""
      arguments[1]: Identifier[130,139] name="undefined"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
"use strict";var undefined=1;console.log("ran",undefined);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
"use strict";var undefined=1;console.log("ran",undefined);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
"use strict";var undefined=1;console.log("ran",undefined);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
"use strict";var undefined=1;console.log("ran",undefined);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
"use strict"
var undefined=1
console.log("ran",undefined)

```
