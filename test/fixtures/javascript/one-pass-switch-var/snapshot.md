## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,11] ,[11,12] name[14,15] =[16,17] num[18,20] ;[20,21] function[22,30] name[31,32] ([32,33] )[33,34] {[35,36] switch[38,44] ([45,46] num[46,47] )[47,48] {[49,50] case[53,57] num[58,59] :[59,60] name[64,65] =[66,67] name[68,69] ++/--[69,71] ;[71,72] return[76,82] ++/--[83,85] name[85,86] ;[86,87] var[91,94] name[95,96] ;[96,97] }[99,100] }[101,102] name[103,104] ([104,105] )[105,106] ;[106,107] name[108,115] .[115,116] name[116,119] ([119,120] name[120,121] ,[121,122] name[123,124] )[124,125] ;[125,126] function[127,135] name[136,137] ([137,138] )[138,139] {[140,141] switch[143,149] ([150,151] num[151,152] )[152,153] {[154,155] case[158,162] num[163,164] :[164,165] name[169,170] =[171,172] num[173,174] ;[174,175] break[179,184] ;[184,185] case[188,192] num[193,194] :[194,195] var[199,202] name[203,204] ;[204,205] }[207,208] return[210,216] name[217,218] ;[218,219] }[220,221] name[222,229] .[229,230] name[230,233] ([233,234] name[234,235] ([235,236] )[236,237] )[237,238] ;[238,239] switch[240,246] ([247,248] num[248,249] )[249,250] {[251,252] case[254,258] ([259,260] name[260,267] .[267,268] name[268,271] ([271,272] string[272,280|273,279]="effect" )[280,281] ,[281,282] num[283,284] )[284,285] :[285,286] var[289,292] name[293,294] ;[294,295] }[296,297] name[298,305] .[305,306] name[306,309] ([309,310] name[310,311] )[311,312] ;[312,313] var[314,317] name[318,319] =[320,321] name[322,326] .[326,327] name[327,333] ([333,334] )[334,335] </>/<=/>=[336,337] num[338,339] ;[339,340] if[341,343] ([344,345] name[345,346] )[346,347] switch[349,355] ([356,357] num[357,358] )[358,359] {[360,361] case[364,368] ([369,370] name[370,377] .[377,378] name[378,381] ([381,382] string[382,388|383,387]="kept" )[388,389] ,[389,390] num[391,392] )[392,393] :[393,394] var[398,401] name[402,403] ;[403,404] }[406,407] else[408,412] name[413,420] .[420,421] name[421,424] ([424,425] num[425,426] )[426,427] ;[427,428] name[429,436] .[436,437] name[437,440] ([440,441] name[441,442] )[442,443] ;[443,444] name[445,450] :[450,451] switch[452,458] ([459,460] num[460,461] )[461,462] {[463,464] case[466,470] ([471,472] name[472,479] .[479,480] name[480,483] ([483,484] string[484,493|485,492]="labeled" )[493,494] ,[494,495] num[496,497] )[497,498] :[498,499] var[502,505] name[506,507] ;[507,508] }[509,510] name[511,518] .[518,519] name[519,522] ([522,523] name[523,524] )[524,525] ;[525,526] end=527
```

## parses: tree

```
Program[0,527] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,5] name="a"
      init: Literal[8,11] value=100 raw="100"
    declarations[1]: VariableDeclarator[14,20]
      id: Identifier[14,15] name="b"
      init: Literal[18,20] value=10 raw="10"
  body[1]: FunctionDeclaration[22,102]
    id: Identifier[31,32] name="f"
    body: BlockStatement[35,102]
      body: SwitchStatement[38,100]
        discriminant: Literal[46,47] value=1 raw="1"
        cases: SwitchCase[53,97]
          test: Literal[58,59] value=1 raw="1"
          consequent[0]: ExpressionStatement[64,72]
            expression: AssignmentExpression[64,71] operator="="
              left: Identifier[64,65] name="b"
              right: UpdateExpression[68,71] operator="++"
                argument: Identifier[68,69] name="a"
          consequent[1]: ReturnStatement[76,87]
            argument: UpdateExpression[83,86] prefix operator="++"
              argument: Identifier[85,86] name="b"
          consequent[2]: VariableDeclaration[91,97] kind="var"
            declarations: VariableDeclarator[95,96]
              id: Identifier[95,96] name="b"
  body[2]: ExpressionStatement[103,107]
    expression: CallExpression[103,106]
      callee: Identifier[103,104] name="f"
  body[3]: ExpressionStatement[108,126]
    expression: CallExpression[108,125]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments[0]: Identifier[120,121] name="a"
      arguments[1]: Identifier[123,124] name="b"
  body[4]: FunctionDeclaration[127,221]
    id: Identifier[136,137] name="h"
    body: BlockStatement[140,221]
      body[0]: SwitchStatement[143,208]
        discriminant: Literal[151,152] value=1 raw="1"
        cases[0]: SwitchCase[158,185]
          test: Literal[163,164] value=1 raw="1"
          consequent[0]: ExpressionStatement[169,175]
            expression: AssignmentExpression[169,174] operator="="
              left: Identifier[169,170] name="x"
              right: Literal[173,174] value=3 raw="3"
          consequent[1]: BreakStatement[179,185]
        cases[1]: SwitchCase[188,205]
          test: Literal[193,194] value=2 raw="2"
          consequent: VariableDeclaration[199,205] kind="var"
            declarations: VariableDeclarator[203,204]
              id: Identifier[203,204] name="x"
      body[1]: ReturnStatement[210,219]
        argument: Identifier[217,218] name="x"
  body[5]: ExpressionStatement[222,239]
    expression: CallExpression[222,238]
      callee: MemberExpression[222,233]
        object: Identifier[222,229] name="console"
        property: Identifier[230,233] name="log"
      arguments: CallExpression[234,237]
        callee: Identifier[234,235] name="h"
  body[6]: SwitchStatement[240,297]
    discriminant: Literal[248,249] value=1 raw="1"
    cases: SwitchCase[254,295]
      test: SequenceExpression[260,284]
        expressions[0]: CallExpression[260,281]
          callee: MemberExpression[260,271]
            object: Identifier[260,267] name="console"
            property: Identifier[268,271] name="log"
          arguments: Literal[272,280] value="effect" raw="\"effect\""
        expressions[1]: Literal[283,284] value=2 raw="2"
      consequent: VariableDeclaration[289,295] kind="var"
        declarations: VariableDeclarator[293,294]
          id: Identifier[293,294] name="y"
  body[7]: ExpressionStatement[298,313]
    expression: CallExpression[298,312]
      callee: MemberExpression[298,309]
        object: Identifier[298,305] name="console"
        property: Identifier[306,309] name="log"
      arguments: Identifier[310,311] name="y"
  body[8]: VariableDeclaration[314,340] kind="var"
    declarations: VariableDeclarator[318,339]
      id: Identifier[318,319] name="c"
      init: BinaryExpression[322,339] operator="<"
        left: CallExpression[322,335]
          callee: MemberExpression[322,333]
            object: Identifier[322,326] name="Math"
            property: Identifier[327,333] name="random"
        right: Literal[338,339] value=2 raw="2"
  body[9]: IfStatement[341,428]
    test: Identifier[345,346] name="c"
    consequent: SwitchStatement[349,407]
      discriminant: Literal[357,358] value=1 raw="1"
      cases: SwitchCase[364,404]
        test: SequenceExpression[370,392]
          expressions[0]: CallExpression[370,389]
            callee: MemberExpression[370,381]
              object: Identifier[370,377] name="console"
              property: Identifier[378,381] name="log"
            arguments: Literal[382,388] value="kept" raw="\"kept\""
          expressions[1]: Literal[391,392] value=2 raw="2"
        consequent: VariableDeclaration[398,404] kind="var"
          declarations: VariableDeclarator[402,403]
            id: Identifier[402,403] name="z"
    alternate: ExpressionStatement[413,428]
      expression: CallExpression[413,427]
        callee: MemberExpression[413,424]
          object: Identifier[413,420] name="console"
          property: Identifier[421,424] name="log"
        arguments: Literal[425,426] value=3 raw="3"
  body[10]: ExpressionStatement[429,444]
    expression: CallExpression[429,443]
      callee: MemberExpression[429,440]
        object: Identifier[429,436] name="console"
        property: Identifier[437,440] name="log"
      arguments: Identifier[441,442] name="z"
  body[11]: LabeledStatement[445,510]
    label: Identifier[445,450] name="label"
    body: SwitchStatement[452,510]
      discriminant: Literal[460,461] value=1 raw="1"
      cases: SwitchCase[466,508]
        test: SequenceExpression[472,497]
          expressions[0]: CallExpression[472,494]
            callee: MemberExpression[472,483]
              object: Identifier[472,479] name="console"
              property: Identifier[480,483] name="log"
            arguments: Literal[484,493] value="labeled" raw="\"labeled\""
          expressions[1]: Literal[496,497] value=2 raw="2"
        consequent: VariableDeclaration[502,508] kind="var"
          declarations: VariableDeclarator[506,507]
            id: Identifier[506,507] name="w"
  body[12]: ExpressionStatement[511,526]
    expression: CallExpression[511,525]
      callee: MemberExpression[511,522]
        object: Identifier[511,518] name="console"
        property: Identifier[519,522] name="log"
      arguments: Identifier[523,524] name="w"
```

## prints {"mode":"beautify"}: code

```
var a = 100, b = 10;
function f() {
  switch (1) {
    case 1:
    b = a++;
    return ++b;
    var b;
  }
}
f();
console.log(a, b);
function h() {
  switch (1) {
    case 1:
    x = 3;
    break;
    case 2:
    var x;
  }
  return x;
}
console.log(h());
switch (1) {
  case console.log("effect"), 2:
  var y;
}
console.log(y);
var c = Math.random() < 2;
if (c) switch (1) {
  case console.log("kept"), 2:
  var z;
} else console.log(3);
console.log(z);
label: switch (1) {
  case console.log("labeled"), 2:
  var w;
}
console.log(w);
```

## prints {"mode":"minify"}: code

```
var a=100,b=10;function f(){switch(1){case 1:b=a++;return++b;var b}}f();console.log(a,b);function h(){switch(1){case 1:x=3;break;case 2:var x}return x}console.log(h());switch(1){case console.log("effect"),2:var y}console.log(y);var c=Math.random()<2;if(c)switch(1){case console.log("kept"),2:var z}else console.log(3);console.log(z);label:switch(1){case console.log("labeled"),2:var w}console.log(w);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var o=100;(function(){e=o++;return++e;var e})();console.log(o,10),console.log(3),console.log("effect"),console.log(void 0);if(Math.random()<2)console.log("kept");else console.log(3);console.log(void 0);if((console.log("labeled"),2)===1)var e;console.log(e);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=100,b=10,y;function f(){b=a++;return++b;var b}f(),console.log(a,b);function h(){return 3}console.log(h()),console.log("effect"),console.log(y);var c=Math.random()<2;if(c)switch(1){case console.log("kept"),2:var z}else console.log(3);console.log(z);if((console.log("labeled"),2)===1)var w;console.log(w);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var a=100;function f(){b=a++;return++b;var b}f(),console.log(a,10);function h(){return 3}console.log(h()),console.log("effect"),console.log(void 0);if(Math.random()<2)console.log("kept");else console.log(3);console.log(void 0);if((console.log("labeled"),2)===1)var w;console.log(w);
```

## prints {"mode":"copy"}: code

```
var a = 100,
	b = 10;
function f() {
	switch (1) {
		case 1:
			b = a++;
			return ++b;
			var b;
	}
}
f();
console.log(a, b);
function h() {
	switch (1) {
		case 1:
			x = 3;
			break;
		case 2:
			var x;
	}
	return x;
}
console.log(h());
switch (1) {
	case (console.log("effect"), 2):
		var y;
}
console.log(y);
var c = Math.random() < 2;
if (c)
	switch (1) {
		case (console.log("kept"), 2):
			var z;
	}
else console.log(3);
console.log(z);
label: switch (1) {
	case (console.log("labeled"), 2):
		var w;
}
console.log(w);

```
