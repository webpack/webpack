## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] string[21,33|22,32]="use strict" ;[33,34] return[36,42] this[43,47] ==/!=/===/!==[48,51] name[52,61] ;[61,62] }[63,64] name[65,72] .[72,73] name[73,76] ([76,77] ([77,78] num[78,79] ,[79,80] name[81,87] )[87,88] ([88,89] )[89,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,64]
    id: Identifier[9,15] name="target"
    body: BlockStatement[18,64]
      body[0]: ExpressionStatement[21,34] directive="use strict"
        expression: Literal[21,33] value="use strict" raw="\"use strict\""
      body[1]: ReturnStatement[36,62]
        argument: BinaryExpression[43,61] operator="==="
          left: ThisExpression[43,47]
          right: Identifier[52,61] name="undefined"
  body[1]: ExpressionStatement[65,92]
    expression: CallExpression[65,91]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: CallExpression[77,90]
        callee: SequenceExpression[78,87]
          expressions[0]: Literal[78,79] value=0 raw="0"
          expressions[1]: Identifier[81,87] name="target"
```

## prints {"mode":"beautify"}: code

```
function target() {
  "use strict";
  return this === undefined;
}
console.log((0, target)());
```

## prints {"mode":"minify"}: code

```
function target(){"use strict";return this===undefined}console.log((0,target)());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{},"mangle":false}: code

```
function target(){"use strict";return this===void 0}console.log(target());
```

## prints {"mode":"copy"}: code

```
function target() {
	"use strict";
	return this === undefined;
}
console.log((0, target)());

```
