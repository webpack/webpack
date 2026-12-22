## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,25] =[26,27] function[28,36] ([37,38] )[38,39] {[40,41] return[42,48] string[49,59|50,58]="Function" ;[59,60] }[61,62] ;[62,63] this[64,68] [[68,69] regexp[69,78|70,77]=/dynamic/ ][78,79] ([79,80] string[80,151|81,150]="Number.prototype.toFixed=function(){return 13};Array.prototype[-1]=17" )[151,152] ([152,153] )[153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] ([168,169] num[169,170] )[170,171] .[171,172] name[172,179] ([179,180] +/-[180,181] num[181,182] )[182,183] )[183,184] ;[184,185] name[186,193] .[193,194] name[194,197] ([197,198] [[198,199] ][199,200] [[200,201] +/-[201,202] num[202,203] ][203,204] )[204,205] ;[205,206] name[207,214] .[214,215] name[215,218] ([218,219] [[219,220] ][220,221] [[221,222] +/-[222,223] num[223,224] ][224,225] )[225,226] ;[226,227] name[228,235] .[235,236] name[236,239] ([239,240] string[240,246|241,245]="tail" )[246,247] ;[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body[0]: ExpressionStatement[0,63]
    expression: AssignmentExpression[0,62] operator="="
      left: MemberExpression[0,25]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="RegExp"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,25] name="toString"
      right: FunctionExpression[28,62]
        body: BlockStatement[40,62]
          body: ReturnStatement[42,60]
            argument: Literal[49,59] value="Function" raw="\"Function\""
  body[1]: ExpressionStatement[64,155]
    expression: CallExpression[64,154]
      callee: CallExpression[64,152]
        callee: MemberExpression[64,79] computed
          object: ThisExpression[64,68]
          property: Literal[69,78] raw="/dynamic/"
        arguments: Literal[80,151] value="Number.prototype.toFixed=function(){return 13};Array.prototype[-1]=17" raw="\"Number.prototype.toFixed=function(){return 13};Array.prototype[-1]=17\""
  body[2]: ExpressionStatement[156,185]
    expression: CallExpression[156,184]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments: CallExpression[168,183]
        callee: MemberExpression[168,179]
          object: Literal[169,170] value=1 raw="1"
          property: Identifier[172,179] name="toFixed"
        arguments: UnaryExpression[180,182] prefix operator="-"
          argument: Literal[181,182] value=1 raw="1"
  body[3]: ExpressionStatement[186,206]
    expression: CallExpression[186,205]
      callee: MemberExpression[186,197]
        object: Identifier[186,193] name="console"
        property: Identifier[194,197] name="log"
      arguments: MemberExpression[198,204] computed
        object: ArrayExpression[198,200]
        property: UnaryExpression[201,203] prefix operator="-"
          argument: Literal[202,203] value=1 raw="1"
  body[4]: ExpressionStatement[207,227]
    expression: CallExpression[207,226]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments: MemberExpression[219,225] computed
        object: ArrayExpression[219,221]
        property: UnaryExpression[222,224] prefix operator="-"
          argument: Literal[223,224] value=1 raw="1"
  body[5]: ExpressionStatement[228,248]
    expression: CallExpression[228,247]
      callee: MemberExpression[228,239]
        object: Identifier[228,235] name="console"
        property: Identifier[236,239] name="log"
      arguments: Literal[240,246] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
RegExp.prototype.toString = function () {
  return "Function";
};
this[/dynamic/](
  "Number.prototype.toFixed=function(){return 13};Array.prototype[-1]=17"
)();
console.log(1..toFixed(-1));
console.log([][-1]);
console.log([][-1]);
console.log("tail");
```

## prints {"mode":"minify"}: code

```
RegExp.prototype.toString=function(){return"Function"};this[/dynamic/]("Number.prototype.toFixed=function(){return 13};Array.prototype[-1]=17")();console.log(1..toFixed(-1));console.log([][-1]);console.log([][-1]);console.log("tail");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
RegExp.prototype.toString=function(){return"Function"},this[/dynamic/]("Number.prototype.toFixed=function(){return 13};Array.prototype[-1]=17")(),console.log(1..toFixed(-1)),console.log([][-1]),console.log([][-1]),console.log("tail");
```

## prints {"mode":"copy"}: code

```
RegExp.prototype.toString = function () { return "Function"; };
this[/dynamic/]("Number.prototype.toFixed=function(){return 13};Array.prototype[-1]=17")();
console.log((1).toFixed(-1));
console.log([][-1]);
console.log([][-1]);
console.log("tail");

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
RegExp.prototype.toString=function(){return"Function"},this[/dynamic/]("Number.prototype.toFixed=function(){return 13};Array.prototype[-1]=17")(),console.log(1..toFixed(-1)),console.log([][-1]),console.log([][-1]),console.log("tail");
```
