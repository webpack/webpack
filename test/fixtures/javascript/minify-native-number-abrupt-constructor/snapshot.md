## tokenizes: tokens

```
[[0,1] ][1,2] .[2,3] name[3,14] .[14,15] name[15,26] ([26,27] string[27,98|28,97]="Number.prototype.toFixed=function(){return 19};Array.prototype[-1]=23" )[98,99] ([99,100] )[100,101] ;[101,102] name[103,110] .[110,111] name[111,114] ([114,115] ([115,116] num[116,117] )[117,118] .[118,119] name[119,126] ([126,127] +/-[127,128] num[128,129] )[129,130] )[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] [[145,146] ][146,147] [[147,148] +/-[148,149] num[149,150] ][150,151] )[151,152] ;[152,153] name[154,161] .[161,162] name[162,165] ([165,166] [[166,167] ][167,168] [[168,169] +/-[169,170] num[170,171] ][171,172] )[172,173] ;[173,174] name[175,182] .[182,183] name[183,186] ([186,187] string[187,193|188,192]="tail" )[193,194] ;[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: ExpressionStatement[0,102]
    expression: CallExpression[0,101]
      callee: CallExpression[0,99]
        callee: MemberExpression[0,26]
          object: MemberExpression[0,14]
            object: ArrayExpression[0,2]
            property: Identifier[3,14] name="constructor"
          property: Identifier[15,26] name="constructor"
        arguments: Literal[27,98] value="Number.prototype.toFixed=function(){return 19};Array.prototype[-1]=23" raw="\"Number.prototype.toFixed=function(){return 19};Array.prototype[-1]=23\""
  body[1]: ExpressionStatement[103,132]
    expression: CallExpression[103,131]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments: CallExpression[115,130]
        callee: MemberExpression[115,126]
          object: Literal[116,117] value=1 raw="1"
          property: Identifier[119,126] name="toFixed"
        arguments: UnaryExpression[127,129] prefix operator="-"
          argument: Literal[128,129] value=1 raw="1"
  body[2]: ExpressionStatement[133,153]
    expression: CallExpression[133,152]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments: MemberExpression[145,151] computed
        object: ArrayExpression[145,147]
        property: UnaryExpression[148,150] prefix operator="-"
          argument: Literal[149,150] value=1 raw="1"
  body[3]: ExpressionStatement[154,174]
    expression: CallExpression[154,173]
      callee: MemberExpression[154,165]
        object: Identifier[154,161] name="console"
        property: Identifier[162,165] name="log"
      arguments: MemberExpression[166,172] computed
        object: ArrayExpression[166,168]
        property: UnaryExpression[169,171] prefix operator="-"
          argument: Literal[170,171] value=1 raw="1"
  body[4]: ExpressionStatement[175,195]
    expression: CallExpression[175,194]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments: Literal[187,193] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
[].constructor.constructor(
  "Number.prototype.toFixed=function(){return 19};Array.prototype[-1]=23"
)();
console.log(1..toFixed(-1));
console.log([][-1]);
console.log([][-1]);
console.log("tail");
```

## prints {"mode":"minify"}: code

```
[].constructor.constructor("Number.prototype.toFixed=function(){return 19};Array.prototype[-1]=23")();console.log(1..toFixed(-1));console.log([][-1]);console.log([][-1]);console.log("tail");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[].constructor.constructor("Number.prototype.toFixed=function(){return 19};Array.prototype[-1]=23")(),console.log(1..toFixed(-1)),console.log([][-1]),console.log([][-1]),console.log("tail");
```

## prints {"mode":"copy"}: code

```
[].constructor.constructor("Number.prototype.toFixed=function(){return 19};Array.prototype[-1]=23")();
console.log((1).toFixed(-1));
console.log([][-1]);
console.log([][-1]);
console.log("tail");

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
[].constructor.constructor("Number.prototype.toFixed=function(){return 19};Array.prototype[-1]=23")(),console.log(1..toFixed(-1)),console.log([][-1]),console.log([][-1]),console.log("tail");
```
