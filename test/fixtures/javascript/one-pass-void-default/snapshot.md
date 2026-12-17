## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] function[12,20] ([21,22] name[22,23] =[24,25] void[26,30] num[31,32] )[32,33] {[34,35] }[35,36] ([36,37] )[37,38] )[38,39] ;[39,40] name[41,48] .[48,49] name[49,52] ([52,53] ([53,54] ([54,55] name[55,56] =[57,58] void[59,63] num[64,65] )[65,66] =>[67,69] {[70,71] }[71,72] )[72,73] ([73,74] )[74,75] )[75,76] ;[76,77] ([78,79] function[79,87] ([88,89] name[89,90] =[91,92] void[93,97] num[98,99] )[99,100] {[101,102] name[104,111] .[111,112] name[112,115] ([115,116] string[116,122|117,121]="body" )[122,123] ;[123,124] }[125,126] )[126,127] ([127,128] )[128,129] ;[129,130] var[131,134] name[135,139] =[140,141] ([142,143] function[143,151] ([152,153] name[153,154] ,[154,155] name[156,157] =[158,159] void[160,164] num[165,166] )[166,167] {[168,169] return[171,177] name[178,179] ;[179,180] }[181,182] )[182,183] ([183,184] num[184,185] )[185,186] ;[186,187] name[188,195] .[195,196] name[196,199] ([199,200] name[200,204] )[204,205] ;[205,206] function[207,215] name[216,217] ([217,218] name[218,219] ,[219,220] name[221,222] =[223,224] void[225,229] num[230,231] )[231,232] {[233,234] return[236,242] name[243,244] ;[244,245] }[246,247] name[248,255] .[255,256] name[256,259] ([259,260] name[260,261] ([261,262] num[262,263] )[263,264] ,[264,265] name[266,267] .[267,268] name[268,274] )[274,275] ;[275,276] name[277,284] .[284,285] name[285,288] ([288,289] function[289,297] ([298,299] name[299,300] =[301,302] void[303,307] name[308,315] .[315,316] name[316,319] ([319,320] string[320,329|321,328]="default" )[329,330] )[330,331] {[332,333] }[333,334] ([334,335] )[335,336] )[336,337] ;[337,338] name[339,346] .[346,347] name[347,350] ([350,351] function[351,359] ([360,361] name[361,362] =[363,364] void[365,369] num[370,371] )[371,372] {[373,374] return[376,382] name[383,392] .[392,393] name[393,399] ;[399,400] }[401,402] ([402,403] num[403,404] ,[404,405] num[406,407] )[407,408] )[408,409] ;[409,410] name[411,418] .[418,419] name[419,422] ([422,423] function[423,431] ([432,433] name[433,434] =[435,436] +/-[437,438] num[438,439] )[439,440] {[441,442] }[442,443] ([443,444] )[444,445] )[445,446] ;[446,447] end=448
```

## parses: tree

```
Program[0,448] sourceType="module"
  body[0]: ExpressionStatement[0,40]
    expression: CallExpression[0,39]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,38]
        callee: FunctionExpression[12,36]
          params: AssignmentPattern[22,32]
            left: Identifier[22,23] name="o"
            right: UnaryExpression[26,32] prefix operator="void"
              argument: Literal[31,32] value=0 raw="0"
          body: BlockStatement[34,36]
  body[1]: ExpressionStatement[41,77]
    expression: CallExpression[41,76]
      callee: MemberExpression[41,52]
        object: Identifier[41,48] name="console"
        property: Identifier[49,52] name="log"
      arguments: CallExpression[53,75]
        callee: ArrowFunctionExpression[54,72]
          params: AssignmentPattern[55,65]
            left: Identifier[55,56] name="o"
            right: UnaryExpression[59,65] prefix operator="void"
              argument: Literal[64,65] value=0 raw="0"
          body: BlockStatement[70,72]
  body[2]: ExpressionStatement[78,130]
    expression: CallExpression[78,129]
      callee: FunctionExpression[79,126]
        params: AssignmentPattern[89,99]
          left: Identifier[89,90] name="o"
          right: UnaryExpression[93,99] prefix operator="void"
            argument: Literal[98,99] value=0 raw="0"
        body: BlockStatement[101,126]
          body: ExpressionStatement[104,124]
            expression: CallExpression[104,123]
              callee: MemberExpression[104,115]
                object: Identifier[104,111] name="console"
                property: Identifier[112,115] name="log"
              arguments: Literal[116,122] value="body" raw="\"body\""
  body[3]: VariableDeclaration[131,187] kind="var"
    declarations: VariableDeclarator[135,186]
      id: Identifier[135,139] name="five"
      init: CallExpression[142,186]
        callee: FunctionExpression[143,182]
          params[0]: Identifier[153,154] name="a"
          params[1]: AssignmentPattern[156,166]
            left: Identifier[156,157] name="o"
            right: UnaryExpression[160,166] prefix operator="void"
              argument: Literal[165,166] value=0 raw="0"
          body: BlockStatement[168,182]
            body: ReturnStatement[171,180]
              argument: Identifier[178,179] name="a"
        arguments: Literal[184,185] value=5 raw="5"
  body[4]: ExpressionStatement[188,206]
    expression: CallExpression[188,205]
      callee: MemberExpression[188,199]
        object: Identifier[188,195] name="console"
        property: Identifier[196,199] name="log"
      arguments: Identifier[200,204] name="five"
  body[5]: FunctionDeclaration[207,247]
    id: Identifier[216,217] name="g"
    params[0]: Identifier[218,219] name="a"
    params[1]: AssignmentPattern[221,231]
      left: Identifier[221,222] name="b"
      right: UnaryExpression[225,231] prefix operator="void"
        argument: Literal[230,231] value=0 raw="0"
    body: BlockStatement[233,247]
      body: ReturnStatement[236,245]
        argument: Identifier[243,244] name="a"
  body[6]: ExpressionStatement[248,276]
    expression: CallExpression[248,275]
      callee: MemberExpression[248,259]
        object: Identifier[248,255] name="console"
        property: Identifier[256,259] name="log"
      arguments[0]: CallExpression[260,264]
        callee: Identifier[260,261] name="g"
        arguments: Literal[262,263] value=1 raw="1"
      arguments[1]: MemberExpression[266,274]
        object: Identifier[266,267] name="g"
        property: Identifier[268,274] name="length"
  body[7]: ExpressionStatement[277,338]
    expression: CallExpression[277,337]
      callee: MemberExpression[277,288]
        object: Identifier[277,284] name="console"
        property: Identifier[285,288] name="log"
      arguments: CallExpression[289,336]
        callee: FunctionExpression[289,334]
          params: AssignmentPattern[299,330]
            left: Identifier[299,300] name="o"
            right: UnaryExpression[303,330] prefix operator="void"
              argument: CallExpression[308,330]
                callee: MemberExpression[308,319]
                  object: Identifier[308,315] name="console"
                  property: Identifier[316,319] name="log"
                arguments: Literal[320,329] value="default" raw="\"default\""
          body: BlockStatement[332,334]
  body[8]: ExpressionStatement[339,410]
    expression: CallExpression[339,409]
      callee: MemberExpression[339,350]
        object: Identifier[339,346] name="console"
        property: Identifier[347,350] name="log"
      arguments: CallExpression[351,408]
        callee: FunctionExpression[351,402]
          params: AssignmentPattern[361,371]
            left: Identifier[361,362] name="o"
            right: UnaryExpression[365,371] prefix operator="void"
              argument: Literal[370,371] value=0 raw="0"
          body: BlockStatement[373,402]
            body: ReturnStatement[376,400]
              argument: MemberExpression[383,399]
                object: Identifier[383,392] name="arguments"
                property: Identifier[393,399] name="length"
        arguments[0]: Literal[403,404] value=1 raw="1"
        arguments[1]: Literal[406,407] value=2 raw="2"
  body[9]: ExpressionStatement[411,447]
    expression: CallExpression[411,446]
      callee: MemberExpression[411,422]
        object: Identifier[411,418] name="console"
        property: Identifier[419,422] name="log"
      arguments: CallExpression[423,445]
        callee: FunctionExpression[423,443]
          params: AssignmentPattern[433,439]
            left: Identifier[433,434] name="o"
            right: UnaryExpression[437,439] prefix operator="-"
              argument: Literal[438,439] value=1 raw="1"
          body: BlockStatement[441,443]
```

## prints {"mode":"beautify"}: code

```
console.log(function (o = void 0) {}());
console.log(((o = void 0) => {})());
(
  function (o = void 0) {
    console.log("body");
  }
)();
var five =
  function (a, o = void 0) {
    return a;
  }(5);
console.log(five);
function g(a, b = void 0) {
  return a;
}
console.log(g(1), g.length);
console.log(function (o = void console.log("default")) {}());
console.log(
  function (o = void 0) {
    return arguments.length;
  }(1, 2)
);
console.log(function (o = -1) {}());
```

## prints {"mode":"minify"}: code

```
console.log(function(o=void 0){}());console.log(((o=void 0)=>{})());(function(o=void 0){console.log("body")})();var five=function(a,o=void 0){return a}(5);console.log(five);function g(a,b=void 0){return a}console.log(g(1),g.length);console.log(function(o=void console.log("default")){}());console.log(function(o=void 0){return arguments.length}(1,2));console.log(function(o=-1){}());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(void 0),console.log(void 0),console.log("body");var five=5;console.log(five);function g(a){return a}console.log(g(1),1),console.log(function(o=void console.log("default")){}()),console.log(function(o=void 0){return arguments.length}(1,2)),console.log(function(o=-1){}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(void 0),console.log(void 0),console.log("body");var five=5;console.log(five);function g(a){return a}console.log(g(1),1),console.log(function(o=void console.log("default")){}()),console.log(function(o=void 0){return arguments.length}(1,2)),console.log(function(o=-1){}());
```

## prints {"mode":"copy"}: code

```
console.log(function (o = void 0) {}());
console.log(((o = void 0) => {})());
(function (o = void 0) {
	console.log("body");
})();
var five = (function (a, o = void 0) {
	return a;
})(5);
console.log(five);
function g(a, b = void 0) {
	return a;
}
console.log(g(1), g.length);
console.log(function (o = void console.log("default")) {}());
console.log(function (o = void 0) {
	return arguments.length;
}(1, 2));
console.log(function (o = -1) {}());

```
