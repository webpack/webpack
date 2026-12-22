## tokenizes: tokens

```
var[0,3] name[4,10] ;[10,11] name[11,18] .[18,19] name[19,22] ([22,23] ([23,24] function[24,32] ([32,33] )[33,34] {[34,35] string[35,47|36,46]="use strict" ;[47,48] return[48,54] this[55,59] ==/!=/===/!==[59,62] void[62,66] num[67,68] }[68,69] )[69,70] ([70,71] )[71,72] )[72,73] ;[73,74] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,10] name="anchor"
  body[1]: ExpressionStatement[11,74]
    expression: CallExpression[11,73]
      callee: MemberExpression[11,22]
        object: Identifier[11,18] name="console"
        property: Identifier[19,22] name="log"
      arguments: CallExpression[23,72]
        callee: FunctionExpression[24,69]
          body: BlockStatement[34,69]
            body[0]: ExpressionStatement[35,48] directive="use strict"
              expression: Literal[35,47] value="use strict" raw="\"use strict\""
            body[1]: ReturnStatement[48,68]
              argument: BinaryExpression[55,68] operator="==="
                left: ThisExpression[55,59]
                right: UnaryExpression[62,68] prefix operator="void"
                  argument: Literal[67,68] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var anchor;
console.log(
  function () {
    "use strict";
    return this === void 0;
  }()
);
```

## prints {"mode":"minify"}: code

```
var anchor;console.log(function(){"use strict";return this===void 0}());
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false,"module":false}: code

```
var anchor;console.log(function(){"use strict";return!0}());
```

## prints {"mode":"copy"}: code

```
var anchor;console.log((function(){"use strict";return this===void 0})());

```
