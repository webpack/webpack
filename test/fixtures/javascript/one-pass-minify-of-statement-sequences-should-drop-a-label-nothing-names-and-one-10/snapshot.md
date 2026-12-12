## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] :[14,15] string[15,27|16,26]="use strict" ;[27,28] return[28,34] this[35,39] }[39,40] name[40,47] .[47,48] name[48,51] ([51,52] typeof[52,58] name[59,60] ([60,61] )[61,62] )[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body[0]: LabeledStatement[13,28]
        label: Identifier[13,14] name="L"
        body: ExpressionStatement[15,28]
          expression: Literal[15,27] value="use strict" raw="\"use strict\""
      body[1]: ReturnStatement[28,39]
        argument: ThisExpression[35,39]
  body[1]: ExpressionStatement[40,63]
    expression: CallExpression[40,63]
      callee: MemberExpression[40,51]
        object: Identifier[40,47] name="console"
        property: Identifier[48,51] name="log"
      arguments: UnaryExpression[52,62] prefix operator="typeof"
        argument: CallExpression[59,62]
          callee: Identifier[59,60] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  L: "use strict";
  return this;
}
console.log(typeof f());
```

## prints {"mode":"minify"}: code

```
function f(){L:"use strict";return this}console.log(typeof f());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(){return this}console.log(typeof f());
```

## prints {"mode":"copy"}: code

```
function f(){L:"use strict";return this}console.log(typeof f())
```
