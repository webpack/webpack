## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] _=[13,16] num[17,18] ;[18,19] var[20,23] name[24,25] =[26,27] num[28,29] ;[29,30] name[31,32] _=[33,35] num[36,37] ;[37,38] name[39,40] _=[41,44] num[45,46] ;[46,47] name[48,55] .[55,56] name[56,59] ([59,60] string[60,63|61,62]="b" )[63,64] ;[64,65] function[66,74] name[75,76] ([76,77] )[77,78] {[79,80] var[82,85] name[86,87] =[88,89] num[90,91] ;[91,92] name[94,95] _=[96,98] num[99,100] ;[100,101] name[103,104] ++/--[104,106] ;[106,107] name[109,116] .[116,117] name[117,120] ([120,121] string[121,124|122,123]="c" )[124,125] ;[125,126] }[127,128] name[129,130] ([130,131] )[131,132] ;[132,133] function[134,142] name[143,144] ([144,145] name[145,146] )[146,147] {[148,149] var[151,154] name[155,156] =[157,158] num[159,160] ;[160,161] name[163,164] _=[165,167] name[168,169] ;[169,170] name[172,179] .[179,180] name[180,183] ([183,184] string[184,187|185,186]="e" )[187,188] ;[188,189] }[190,191] name[192,193] ([193,194] {[194,195] name[196,203] :[203,204] function[205,213] ([214,215] )[215,216] {[217,218] name[219,226] .[226,227] name[227,230] ([230,231] string[231,240|232,239]="valueOf" )[240,241] ;[241,242] return[243,249] num[250,251] ;[251,252] }[253,254] }[255,256] )[256,257] ;[257,258] function[259,267] name[268,269] ([269,270] )[270,271] {[272,273] var[275,278] name[279,280] =[281,282] string[283,286|284,285]="s" ;[286,287] name[289,290] _=[291,293] num[294,295] ;[295,296] return[298,304] name[305,306] ;[306,307] }[308,309] name[310,317] .[317,318] name[318,321] ([321,322] name[322,323] ([323,324] )[324,325] )[325,326] ;[326,327] const[328,333] name[334,335] =[336,337] num[338,339] ;[339,340] try[341,344] {[345,346] name[348,349] _=[350,352] num[353,354] ;[354,355] }[356,357] catch[358,363] ([364,365] name[365,370] )[370,371] {[372,373] name[375,382] .[382,383] name[383,386] ([386,387] string[387,395|388,394]="caught" )[395,396] ;[396,397] }[398,399] end=400
```

## parses: tree

```
Program[0,400] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=3 raw="3"
  body[1]: ExpressionStatement[11,19]
    expression: AssignmentExpression[11,18] operator="**="
      left: Identifier[11,12] name="a"
      right: Literal[17,18] value=2 raw="2"
  body[2]: VariableDeclaration[20,30] kind="var"
    declarations: VariableDeclarator[24,29]
      id: Identifier[24,25] name="b"
      init: Literal[28,29] value=1 raw="1"
  body[3]: ExpressionStatement[31,38]
    expression: AssignmentExpression[31,37] operator="+="
      left: Identifier[31,32] name="b"
      right: Literal[36,37] value=2 raw="2"
  body[4]: ExpressionStatement[39,47]
    expression: AssignmentExpression[39,46] operator="<<="
      left: Identifier[39,40] name="b"
      right: Literal[45,46] value=1 raw="1"
  body[5]: ExpressionStatement[48,65]
    expression: CallExpression[48,64]
      callee: MemberExpression[48,59]
        object: Identifier[48,55] name="console"
        property: Identifier[56,59] name="log"
      arguments: Literal[60,63] value="b" raw="\"b\""
  body[6]: FunctionDeclaration[66,128]
    id: Identifier[75,76] name="f"
    body: BlockStatement[79,128]
      body[0]: VariableDeclaration[82,92] kind="var"
        declarations: VariableDeclarator[86,91]
          id: Identifier[86,87] name="c"
          init: Literal[90,91] value=4 raw="4"
      body[1]: ExpressionStatement[94,101]
        expression: AssignmentExpression[94,100] operator="-="
          left: Identifier[94,95] name="c"
          right: Literal[99,100] value=1 raw="1"
      body[2]: ExpressionStatement[103,107]
        expression: UpdateExpression[103,106] operator="++"
          argument: Identifier[103,104] name="c"
      body[3]: ExpressionStatement[109,126]
        expression: CallExpression[109,125]
          callee: MemberExpression[109,120]
            object: Identifier[109,116] name="console"
            property: Identifier[117,120] name="log"
          arguments: Literal[121,124] value="c" raw="\"c\""
  body[7]: ExpressionStatement[129,133]
    expression: CallExpression[129,132]
      callee: Identifier[129,130] name="f"
  body[8]: FunctionDeclaration[134,191]
    id: Identifier[143,144] name="g"
    params: Identifier[145,146] name="d"
    body: BlockStatement[148,191]
      body[0]: VariableDeclaration[151,161] kind="var"
        declarations: VariableDeclarator[155,160]
          id: Identifier[155,156] name="e"
          init: Literal[159,160] value=1 raw="1"
      body[1]: ExpressionStatement[163,170]
        expression: AssignmentExpression[163,169] operator="+="
          left: Identifier[163,164] name="e"
          right: Identifier[168,169] name="d"
      body[2]: ExpressionStatement[172,189]
        expression: CallExpression[172,188]
          callee: MemberExpression[172,183]
            object: Identifier[172,179] name="console"
            property: Identifier[180,183] name="log"
          arguments: Literal[184,187] value="e" raw="\"e\""
  body[9]: ExpressionStatement[192,258]
    expression: CallExpression[192,257]
      callee: Identifier[192,193] name="g"
      arguments: ObjectExpression[194,256]
        properties: Property[196,254] kind="init"
          key: Identifier[196,203] name="valueOf"
          value: FunctionExpression[205,254]
            body: BlockStatement[217,254]
              body[0]: ExpressionStatement[219,242]
                expression: CallExpression[219,241]
                  callee: MemberExpression[219,230]
                    object: Identifier[219,226] name="console"
                    property: Identifier[227,230] name="log"
                  arguments: Literal[231,240] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[243,252]
                argument: Literal[250,251] value=1 raw="1"
  body[10]: FunctionDeclaration[259,309]
    id: Identifier[268,269] name="h"
    body: BlockStatement[272,309]
      body[0]: VariableDeclaration[275,287] kind="var"
        declarations: VariableDeclarator[279,286]
          id: Identifier[279,280] name="s"
          init: Literal[283,286] value="s" raw="\"s\""
      body[1]: ExpressionStatement[289,296]
        expression: AssignmentExpression[289,295] operator="+="
          left: Identifier[289,290] name="s"
          right: Literal[294,295] value=1 raw="1"
      body[2]: ReturnStatement[298,307]
        argument: Identifier[305,306] name="s"
  body[11]: ExpressionStatement[310,327]
    expression: CallExpression[310,326]
      callee: MemberExpression[310,321]
        object: Identifier[310,317] name="console"
        property: Identifier[318,321] name="log"
      arguments: CallExpression[322,325]
        callee: Identifier[322,323] name="h"
  body[12]: VariableDeclaration[328,340] kind="const"
    declarations: VariableDeclarator[334,339]
      id: Identifier[334,335] name="k"
      init: Literal[338,339] value=1 raw="1"
  body[13]: TryStatement[341,399]
    block: BlockStatement[345,357]
      body: ExpressionStatement[348,355]
        expression: AssignmentExpression[348,354] operator="+="
          left: Identifier[348,349] name="k"
          right: Literal[353,354] value=1 raw="1"
    handler: CatchClause[358,399]
      param: Identifier[365,370] name="error"
      body: BlockStatement[372,399]
        body: ExpressionStatement[375,397]
          expression: CallExpression[375,396]
            callee: MemberExpression[375,386]
              object: Identifier[375,382] name="console"
              property: Identifier[383,386] name="log"
            arguments: Literal[387,395] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
var a = 3;
a **= 2;
var b = 1;
b += 2;
b <<= 1;
console.log("b");
function f() {
  var c = 4;
  c -= 1;
  c++;
  console.log("c");
}
f();
function g(d) {
  var e = 1;
  e += d;
  console.log("e");
}
g(
  {
    valueOf: function() {
      console.log("valueOf");
      return 1;
    }
  }
);
function h() {
  var s = "s";
  s += 1;
  return s;
}
console.log(h());
const k = 1;
try {
  k += 1;
} catch (error) {
  console.log("caught");
}
```

## prints {"mode":"minify"}: code

```
var a=3;a**=2;var b=1;b+=2;b<<=1;console.log("b");function f(){var c=4;c-=1;c++;console.log("c")}f();function g(d){var e=1;e+=d;console.log("e")}g({valueOf:function(){console.log("valueOf");return 1}});function h(){var s="s";s+=1;return s}console.log(h());const k=1;try{k+=1}catch(error){console.log("caught")}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("b"),console.log("c"),function(d){var e=1;e+=d,console.log("e")}({valueOf:function(){return console.log("valueOf"),1}}),console.log("s1");const k=1;try{k+=1}catch(error){console.log("caught")}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=3;a**=2;var b=1;b+=2,b<<=1,console.log("b");function f(){console.log("c")}f();function g(d){var e=1;e+=d,console.log("e")}g({valueOf:function(){return console.log("valueOf"),1}});function h(){return"s1"}console.log(h());const k=1;try{k+=1}catch(error){console.log("caught")}
```

## prints {"mode":"copy"}: code

```
var a = 3;
a **= 2;
var b = 1;
b += 2;
b <<= 1;
console.log("b");
function f() {
	var c = 4;
	c -= 1;
	c++;
	console.log("c");
}
f();
function g(d) {
	var e = 1;
	e += d;
	console.log("e");
}
g({ valueOf: function () { console.log("valueOf"); return 1; } });
function h() {
	var s = "s";
	s += 1;
	return s;
}
console.log(h());
const k = 1;
try {
	k += 1;
} catch (error) {
	console.log("caught");
}

```
