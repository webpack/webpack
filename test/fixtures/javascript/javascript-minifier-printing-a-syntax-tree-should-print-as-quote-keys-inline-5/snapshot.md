## tokenizes: tokens

```
string[0,15|1,14]="use strict" ;[15,16] name[16,23] .[23,24] name[24,27] ([27,28] num[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,16] directive="\\x75se strict"
    expression: Literal[0,15] value="use strict" raw="'\\x75se strict'"
  body[1]: ExpressionStatement[16,30]
    expression: CallExpression[16,30]
      callee: MemberExpression[16,27]
        object: Identifier[16,23] name="console"
        property: Identifier[24,27] name="log"
      arguments: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
'\x75se strict';
console.log(1);
```

## prints {"mode":"minify"}: code

```
'\x75se strict';console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"inline_script":false}}: code

```
'\x75se strict';console.log(1);
```

## prints {"mode":"copy"}: code

```
'\x75se strict';console.log(1)
```
