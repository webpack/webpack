## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] ++/--[12,14] ;[14,15] ([16,17] function[17,25] ([26,27] )[27,28] {[29,30] name[32,39] .[39,40] name[40,43] ([43,44] string[44,47|45,46]="f" )[47,48] ;[48,49] }[50,51] )[51,52] .[52,53] name[53,57] ([57,58] this[58,62] )[62,63] ;[63,64] name[65,72] .[72,73] name[73,76] ([76,77] name[77,78] )[78,79] ;[79,80] ([81,82] {[82,83] name[85,88] name[89,90] ([90,91] )[91,92] {[93,94] name[97,104] .[104,105] name[105,108] ([108,109] string[109,112|110,111]="g" )[112,113] ;[113,114] return[117,123] num[124,125] ;[125,126] }[128,129] }[130,131] )[131,132] .[132,133] name[133,134] ;[134,135] ([136,137] function[137,145] ([146,147] )[147,148] {[149,150] name[152,159] .[159,160] name[160,163] ([163,164] string[164,167|165,166]="h" )[167,168] ;[168,169] }[170,171] )[171,172] .[172,173] name[173,177] ([177,178] this[178,182] )[182,183] ;[183,184] name[185,192] .[192,193] name[193,196] ([196,197] num[197,198] )[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,15]
    expression: UpdateExpression[11,14] operator="++"
      argument: Identifier[11,12] name="a"
  body[2]: ExpressionStatement[16,64]
    expression: CallExpression[16,63]
      callee: MemberExpression[16,57]
        object: FunctionExpression[17,51]
          body: BlockStatement[29,51]
            body: ExpressionStatement[32,49]
              expression: CallExpression[32,48]
                callee: MemberExpression[32,43]
                  object: Identifier[32,39] name="console"
                  property: Identifier[40,43] name="log"
                arguments: Literal[44,47] value="f" raw="\"f\""
        property: Identifier[53,57] name="call"
      arguments: ThisExpression[58,62]
  body[3]: ExpressionStatement[65,80]
    expression: CallExpression[65,79]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: Identifier[77,78] name="a"
  body[4]: ExpressionStatement[81,135]
    expression: MemberExpression[81,134]
      object: ObjectExpression[82,131]
        properties: Property[85,129] kind="get"
          key: Identifier[89,90] name="x"
          value: FunctionExpression[90,129]
            body: BlockStatement[93,129]
              body[0]: ExpressionStatement[97,114]
                expression: CallExpression[97,113]
                  callee: MemberExpression[97,108]
                    object: Identifier[97,104] name="console"
                    property: Identifier[105,108] name="log"
                  arguments: Literal[109,112] value="g" raw="\"g\""
              body[1]: ReturnStatement[117,126]
                argument: Literal[124,125] value=1 raw="1"
      property: Identifier[133,134] name="x"
  body[5]: ExpressionStatement[136,184]
    expression: CallExpression[136,183]
      callee: MemberExpression[136,177]
        object: FunctionExpression[137,171]
          body: BlockStatement[149,171]
            body: ExpressionStatement[152,169]
              expression: CallExpression[152,168]
                callee: MemberExpression[152,163]
                  object: Identifier[152,159] name="console"
                  property: Identifier[160,163] name="log"
                arguments: Literal[164,167] value="h" raw="\"h\""
        property: Identifier[173,177] name="call"
      arguments: ThisExpression[178,182]
  body[6]: ExpressionStatement[185,200]
    expression: CallExpression[185,199]
      callee: MemberExpression[185,196]
        object: Identifier[185,192] name="console"
        property: Identifier[193,196] name="log"
      arguments: Literal[197,198] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
a++;
(
  function () {
    console.log("f");
  }
).call(this);
console.log(a);
(
  {
    get x() {
      console.log("g");
      return 1;
    }
  }
).x;
(
  function () {
    console.log("h");
  }
).call(this);
console.log(2);
```

## prints {"mode":"minify"}: code

```
var a=1;a++;(function(){console.log("f")}).call(this);console.log(a);({get x(){console.log("g");return 1}}).x;(function(){console.log("h")}).call(this);console.log(2);
```

## prints {"mode":"minify","compress":{}}: code

```
var a=1;a++,function(){console.log("f")}.call(this),console.log(a),{get x(){return console.log("g"),1}}.x,function(){console.log("h")}.call(this),console.log(2);
```

## prints {"mode":"copy"}: code

```
var a = 1;
a++;
(function () {
	console.log("f");
}).call(this);
console.log(a);
({
	get x() {
		console.log("g");
		return 1;
	}
}).x;
(function () {
	console.log("h");
}).call(this);
console.log(2);

```
