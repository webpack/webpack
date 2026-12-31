## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,24] =[25,26] function[27,35] ([36,37] )[37,38] {[39,40] name[42,49] .[49,50] name[50,53] ([53,54] string[54,68|55,67]="regexp value" )[68,69] ;[69,70] return[72,78] num[79,80] ;[80,81] }[82,83] ;[83,84] regexp[85,88|86,87]=/x/ </>/<=/>=[89,90] num[91,92] ;[92,93] delete[94,100] name[101,107] .[107,108] name[108,117] .[117,118] name[118,125] ;[125,126] name[127,133] .[133,134] name[134,143] .[143,144] name[144,152] =[153,154] function[155,163] ([164,165] )[165,166] {[167,168] name[170,177] .[177,178] name[178,181] ([181,182] string[182,197|183,196]="regexp string" )[197,198] ;[198,199] return[201,207] string[208,211|209,210]="1" ;[211,212] }[213,214] ;[214,215] regexp[216,219|217,218]=/x/ </>/<=/>=[220,222] num[223,224] ;[224,225] name[226,231] .[231,232] name[232,241] .[241,242] name[242,249] =[250,251] function[252,260] ([261,262] )[262,263] {[264,265] name[267,274] .[274,275] name[275,278] ([278,279] string[279,292|280,291]="array value" )[292,293] ;[293,294] return[296,302] num[303,304] ;[304,305] }[306,307] ;[307,308] [[309,310] num[310,311] ][311,312] </>/<=/>=[313,314] num[315,316] ;[316,317] name[318,325] .[325,326] name[326,329] ([329,330] string[330,336|331,335]="done" )[336,337] ;[337,338] end=339
```

## parses: tree

```
Program[0,339] sourceType="module"
  body[0]: ExpressionStatement[0,84]
    expression: AssignmentExpression[0,83] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="RegExp"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,24] name="valueOf"
      right: FunctionExpression[27,83]
        body: BlockStatement[39,83]
          body[0]: ExpressionStatement[42,70]
            expression: CallExpression[42,69]
              callee: MemberExpression[42,53]
                object: Identifier[42,49] name="console"
                property: Identifier[50,53] name="log"
              arguments: Literal[54,68] value="regexp value" raw="\"regexp value\""
          body[1]: ReturnStatement[72,81]
            argument: Literal[79,80] value=1 raw="1"
  body[1]: ExpressionStatement[85,93]
    expression: BinaryExpression[85,92] operator="<"
      left: Literal[85,88] raw="/x/"
      right: Literal[91,92] value=2 raw="2"
  body[2]: ExpressionStatement[94,126]
    expression: UnaryExpression[94,125] prefix operator="delete"
      argument: MemberExpression[101,125]
        object: MemberExpression[101,117]
          object: Identifier[101,107] name="RegExp"
          property: Identifier[108,117] name="prototype"
        property: Identifier[118,125] name="valueOf"
  body[3]: ExpressionStatement[127,215]
    expression: AssignmentExpression[127,214] operator="="
      left: MemberExpression[127,152]
        object: MemberExpression[127,143]
          object: Identifier[127,133] name="RegExp"
          property: Identifier[134,143] name="prototype"
        property: Identifier[144,152] name="toString"
      right: FunctionExpression[155,214]
        body: BlockStatement[167,214]
          body[0]: ExpressionStatement[170,199]
            expression: CallExpression[170,198]
              callee: MemberExpression[170,181]
                object: Identifier[170,177] name="console"
                property: Identifier[178,181] name="log"
              arguments: Literal[182,197] value="regexp string" raw="\"regexp string\""
          body[1]: ReturnStatement[201,212]
            argument: Literal[208,211] value="1" raw="\"1\""
  body[4]: ExpressionStatement[216,225]
    expression: BinaryExpression[216,224] operator="<="
      left: Literal[216,219] raw="/x/"
      right: Literal[223,224] value=2 raw="2"
  body[5]: ExpressionStatement[226,308]
    expression: AssignmentExpression[226,307] operator="="
      left: MemberExpression[226,249]
        object: MemberExpression[226,241]
          object: Identifier[226,231] name="Array"
          property: Identifier[232,241] name="prototype"
        property: Identifier[242,249] name="valueOf"
      right: FunctionExpression[252,307]
        body: BlockStatement[264,307]
          body[0]: ExpressionStatement[267,294]
            expression: CallExpression[267,293]
              callee: MemberExpression[267,278]
                object: Identifier[267,274] name="console"
                property: Identifier[275,278] name="log"
              arguments: Literal[279,292] value="array value" raw="\"array value\""
          body[1]: ReturnStatement[296,305]
            argument: Literal[303,304] value=1 raw="1"
  body[6]: ExpressionStatement[309,317]
    expression: BinaryExpression[309,316] operator=">"
      left: ArrayExpression[309,312]
        elements: Literal[310,311] value=1 raw="1"
      right: Literal[315,316] value=2 raw="2"
  body[7]: ExpressionStatement[318,338]
    expression: CallExpression[318,337]
      callee: MemberExpression[318,329]
        object: Identifier[318,325] name="console"
        property: Identifier[326,329] name="log"
      arguments: Literal[330,336] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
RegExp.prototype.valueOf = function () {
  console.log("regexp value");
  return 1;
};
/x/ < 2;
delete RegExp.prototype.valueOf;
RegExp.prototype.toString = function () {
  console.log("regexp string");
  return "1";
};
/x/ <= 2;
Array.prototype.valueOf = function () {
  console.log("array value");
  return 1;
};
[1] > 2;
console.log("done");
```

## prints {"mode":"minify"}: code

```
RegExp.prototype.valueOf=function(){console.log("regexp value");return 1};/x/<2;delete RegExp.prototype.valueOf;RegExp.prototype.toString=function(){console.log("regexp string");return"1"};/x/<=2;Array.prototype.valueOf=function(){console.log("array value");return 1};[1]>2;console.log("done");
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
RegExp.prototype.valueOf=function(){return console.log("regexp value"),1},/x/<2,delete RegExp.prototype.valueOf,RegExp.prototype.toString=function(){return console.log("regexp string"),"1"},/x/<2,Array.prototype.valueOf=function(){return console.log("array value"),1},[1]>2,console.log("done");
```

## prints {"mode":"minify","compress":{"unsafe":true,"pureConversions":false},"mangle":false}: code

```
RegExp.prototype.valueOf=function(){return console.log("regexp value"),1},/x/<2,delete RegExp.prototype.valueOf,RegExp.prototype.toString=function(){return console.log("regexp string"),"1"},/x/<2,Array.prototype.valueOf=function(){return console.log("array value"),1},[1]>2,console.log("done");
```

## prints {"mode":"copy"}: code

```
RegExp.prototype.valueOf = function () {
	console.log("regexp value");
	return 1;
};
/x/ < 2;
delete RegExp.prototype.valueOf;
RegExp.prototype.toString = function () {
	console.log("regexp string");
	return "1";
};
/x/ <= 2;
Array.prototype.valueOf = function () {
	console.log("array value");
	return 1;
};
[1] > 2;
console.log("done");

```
