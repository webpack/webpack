## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] do[13,15] {[15,16] ([16,17] function[17,25] ([25,26] )[26,27] {[27,28] return[28,34] string[35,47|36,46]="use strict" }[47,48] )[48,49] ([49,50] )[50,51] ;[51,52] name[52,56] ([56,57] string[57,67|58,66]="continue" )[67,68] ;[68,69] continue[69,77] }[77,78] while[78,83] ([83,84] false[84,89] )[89,90] ;[90,91] return[91,97] this[98,102] ==/!=/===/!==[102,105] name[105,114] }[114,115] function[115,123] name[124,128] ([128,129] name[129,134] )[134,135] {[135,136] name[136,143] .[143,144] name[144,147] ([147,148] name[148,153] )[153,154] }[154,155] name[155,162] .[162,163] name[163,166] ([166,167] name[167,168] ([168,169] )[169,170] )[170,171] ;[171,172] end=173
```

## parses: tree

```
Program[0,173] sourceType="module"
  body[0]: FunctionDeclaration[0,115]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,115]
      body[0]: DoWhileStatement[13,91]
        body: BlockStatement[15,78]
          body[0]: ExpressionStatement[16,52]
            expression: CallExpression[16,51]
              callee: FunctionExpression[17,48]
                body: BlockStatement[27,48]
                  body: ReturnStatement[28,47]
                    argument: Literal[35,47] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[52,69]
            expression: CallExpression[52,68]
              callee: Identifier[52,56] name="mark"
              arguments: Literal[57,67] value="continue" raw="\"continue\""
          body[2]: ContinueStatement[69,77]
        test: Literal[84,89] value=false raw="false"
      body[1]: ReturnStatement[91,114]
        argument: BinaryExpression[98,114] operator="==="
          left: ThisExpression[98,102]
          right: Identifier[105,114] name="undefined"
  body[1]: FunctionDeclaration[115,155]
    id: Identifier[124,128] name="mark"
    params: Identifier[129,134] name="value"
    body: BlockStatement[135,155]
      body: ExpressionStatement[136,154]
        expression: CallExpression[136,154]
          callee: MemberExpression[136,147]
            object: Identifier[136,143] name="console"
            property: Identifier[144,147] name="log"
          arguments: Identifier[148,153] name="value"
  body[2]: ExpressionStatement[155,172]
    expression: CallExpression[155,171]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments: CallExpression[167,170]
        callee: Identifier[167,168] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  do {
    (
      function () {
        return "use strict";
      }
    )();
    mark("continue");
    continue;
  } while (false);
  return this === undefined;
}
function mark(value) {
  console.log(value);
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){do{(function(){return"use strict"})();mark("continue");continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"minify","ecma":5,"compress":{"side_effects":false,"ecma":5},"mangle":false,"module":false,"sourceType":"script"}: code

```
function f(){do{;"use strict";mark("continue")}while(0);return this===void 0}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){do{(function(){return "use strict"})();mark("continue");continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());

```
