## tokenizes: tokens

```
do[0,2] {[3,4] string[5,17|6,16]="use strict" ;[17,18] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="loop" )[37,38] ;[38,39] }[40,41] while[42,47] ([48,49] num[49,50] )[50,51] ;[51,52] name[53,60] .[60,61] name[61,64] ([64,65] function[65,73] ([74,75] )[75,76] {[77,78] return[79,85] this[86,90] ==/!=/===/!==[91,94] name[95,104] ;[104,105] }[106,107] ([107,108] )[108,109] )[109,110] ;[110,111] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body[0]: DoWhileStatement[0,52]
    body: BlockStatement[3,41]
      body[0]: ExpressionStatement[5,18]
        expression: Literal[5,17] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[19,39]
        expression: CallExpression[19,38]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,37] value="loop" raw="\"loop\""
    test: Literal[49,50] value=0 raw="0"
  body[1]: ExpressionStatement[53,111]
    expression: CallExpression[53,110]
      callee: MemberExpression[53,64]
        object: Identifier[53,60] name="console"
        property: Identifier[61,64] name="log"
      arguments: CallExpression[65,109]
        callee: FunctionExpression[65,107]
          body: BlockStatement[77,107]
            body: ReturnStatement[79,105]
              argument: BinaryExpression[86,104] operator="==="
                left: ThisExpression[86,90]
                right: Identifier[95,104] name="undefined"
```

## prints {"mode":"beautify"}: code

```
do {
  "use strict";
  console.log("loop");
} while (0);
console.log(
  function () {
    return this === undefined;
  }()
);
```

## prints {"mode":"minify"}: code

```
do{"use strict";console.log("loop")}while(0);console.log(function(){return this===undefined}());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
{"use strict";console.log("loop")}console.log(function(){return this===void 0}());
```

## prints {"mode":"minify","compress":{"side_effects":false,"sequences":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
{"use strict";console.log("loop")}console.log(function(){return this===void 0}());
```

## prints {"mode":"beautify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
{
  "use strict";
  console.log("loop");
}
console.log(
  function () {
    return this === void 0;
  }()
);
```

## prints {"mode":"minify","compress":{"side_effects":false,"ecma":5},"mangle":true,"module":false,"sourceType":"script","ecma":5}: code

```
{"use strict";console.log("loop")}console.log(function(){return this===void 0}());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script","format":{"semicolons":false}}: code

```
{"use strict"
console.log("loop")}console.log(function(){return this===void 0}())

```

## prints {"mode":"copy"}: code

```
do { "use strict"; console.log("loop"); } while (0);
console.log(function () { return this === undefined; }());

```
