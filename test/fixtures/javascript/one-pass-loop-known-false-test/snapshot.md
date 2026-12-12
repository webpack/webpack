## tokenizes: tokens

```
comment[0,76|2,76|0,2]// var[77,80] name[81,82] ;[82,83] while[84,89] ([90,91] name[91,92] &&[93,95] num[96,97] )[97,98] name[99,100] ([100,101] )[101,102] ;[102,103] for[104,107] ([108,109] var[109,112] name[113,114] =[115,116] num[117,118] ,[118,119] name[120,121] ;[121,122] name[123,124] &&[125,127] ([128,129] name[129,130] ||[131,133] name[134,135] )[135,136] &&[137,139] num[140,141] ;[141,142] ++/--[143,145] name[145,146] )[146,147] {[148,149] name[151,152] ([152,153] )[153,154] ;[154,155] var[157,160] name[161,164] ;[164,165] }[166,167] function[168,176] name[177,178] ([178,179] )[179,180] {[181,182] for[184,187] ([188,189] var[189,192] name[193,194] =[195,196] num[197,198] ;[198,199] num[200,201] ;[201,202] )[203,204] {[205,206] var[209,212] name[213,214] ;[214,215] }[217,218] return[220,226] [[227,228] name[228,229] ,[229,230] name[231,232] ][232,233] ;[233,234] }[235,236] function[237,245] name[246,247] ([247,248] )[248,249] {[250,251] for[253,256] ([257,258] var[258,261] name[262,263] =[264,265] num[266,267] ;[267,268] name[269,270] &&[271,273] num[274,275] ;[275,276] )[277,278] name[279,280] ([280,281] )[281,282] ;[282,283] return[285,291] name[292,293] ;[293,294] }[295,296] function[297,305] name[306,307] ([307,308] name[308,313] )[313,314] {[315,316] for[318,321] ([322,323] ;[323,324] name[325,330] .[330,331] name[331,332] &&[333,335] num[336,337] ;[337,338] )[339,340] {[341,342] var[345,348] name[349,350] ;[350,351] }[353,354] return[356,362] name[363,364] ;[364,365] }[366,367] function[368,376] name[377,378] ([378,379] name[379,380] )[380,381] {[382,383] for[385,388] ([389,390] var[390,393] name[394,395] =[396,397] num[398,399] ;[399,400] name[401,402] &&[403,405] num[406,407] ;[407,408] name[409,410] ++/--[410,412] )[412,413] {[414,415] var[418,421] name[422,423] =[424,425] name[426,427] ;[427,428] }[430,431] return[433,439] [[440,441] name[441,442] ,[442,443] name[444,445] ][445,446] ;[446,447] }[448,449] name[450,457] .[457,458] name[458,461] ([461,462] name[462,463] ,[463,464] name[465,466] ,[466,467] name[468,469] ,[469,470] name[471,474] ,[474,475] name[476,477] ([477,478] )[478,479] ,[479,480] name[481,482] ([482,483] )[483,484] ,[484,485] name[486,487] ([487,488] {[488,489] name[490,493] name[494,495] ([495,496] )[496,497] {[498,499] name[500,507] .[507,508] name[508,511] ([511,512] string[512,518|513,517]="read" )[518,519] ;[519,520] return[521,527] num[528,529] ;[529,530] }[531,532] }[533,534] )[534,535] ,[535,536] name[537,538] ([538,539] num[539,540] )[540,541] )[541,542] ;[542,543] end=544
```

## parses: tree

```
Program[0,544] sourceType="module"
  body[0]: VariableDeclaration[77,83] kind="var"
    declarations: VariableDeclarator[81,82]
      id: Identifier[81,82] name="x"
  body[1]: WhileStatement[84,103]
    test: LogicalExpression[91,97] operator="&&"
      left: Identifier[91,92] name="x"
      right: Literal[96,97] value=0 raw="0"
    body: ExpressionStatement[99,103]
      expression: CallExpression[99,102]
        callee: Identifier[99,100] name="f"
  body[2]: ForStatement[104,167]
    init: VariableDeclaration[109,121] kind="var"
      declarations[0]: VariableDeclarator[113,118]
        id: Identifier[113,114] name="a"
        init: Literal[117,118] value=1 raw="1"
      declarations[1]: VariableDeclarator[120,121]
        id: Identifier[120,121] name="b"
    test: LogicalExpression[123,141] operator="&&"
      left: LogicalExpression[123,136] operator="&&"
        left: Identifier[123,124] name="a"
        right: LogicalExpression[129,135] operator="||"
          left: Identifier[129,130] name="b"
          right: Identifier[134,135] name="a"
      right: Literal[140,141] value=0 raw="0"
    update: UpdateExpression[143,146] prefix operator="++"
      argument: Identifier[145,146] name="a"
    body: BlockStatement[148,167]
      body[0]: ExpressionStatement[151,155]
        expression: CallExpression[151,154]
          callee: Identifier[151,152] name="f"
      body[1]: VariableDeclaration[157,165] kind="var"
        declarations: VariableDeclarator[161,164]
          id: Identifier[161,164] name="moo"
  body[3]: FunctionDeclaration[168,236]
    id: Identifier[177,178] name="f"
    body: BlockStatement[181,236]
      body[0]: ForStatement[184,218]
        init: VariableDeclaration[189,198] kind="var"
          declarations: VariableDeclarator[193,198]
            id: Identifier[193,194] name="i"
            init: Literal[197,198] value=0 raw="0"
        test: Literal[200,201] value=0 raw="0"
        body: BlockStatement[205,218]
          body: VariableDeclaration[209,215] kind="var"
            declarations: VariableDeclarator[213,214]
              id: Identifier[213,214] name="q"
      body[1]: ReturnStatement[220,234]
        argument: ArrayExpression[227,233]
          elements[0]: Identifier[228,229] name="i"
          elements[1]: Identifier[231,232] name="q"
  body[4]: FunctionDeclaration[237,296]
    id: Identifier[246,247] name="g"
    body: BlockStatement[250,296]
      body[0]: ForStatement[253,283]
        init: VariableDeclaration[258,267] kind="var"
          declarations: VariableDeclarator[262,267]
            id: Identifier[262,263] name="j"
            init: Literal[266,267] value=1 raw="1"
        test: LogicalExpression[269,275] operator="&&"
          left: Identifier[269,270] name="j"
          right: Literal[274,275] value=0 raw="0"
        body: ExpressionStatement[279,283]
          expression: CallExpression[279,282]
            callee: Identifier[279,280] name="f"
      body[1]: ReturnStatement[285,294]
        argument: Identifier[292,293] name="j"
  body[5]: FunctionDeclaration[297,367]
    id: Identifier[306,307] name="h"
    params: Identifier[308,313] name="probe"
    body: BlockStatement[315,367]
      body[0]: ForStatement[318,354]
        test: LogicalExpression[325,337] operator="&&"
          left: MemberExpression[325,332]
            object: Identifier[325,330] name="probe"
            property: Identifier[331,332] name="x"
          right: Literal[336,337] value=0 raw="0"
        body: BlockStatement[341,354]
          body: VariableDeclaration[345,351] kind="var"
            declarations: VariableDeclarator[349,350]
              id: Identifier[349,350] name="r"
      body[1]: ReturnStatement[356,365]
        argument: Identifier[363,364] name="r"
  body[6]: FunctionDeclaration[368,449]
    id: Identifier[377,378] name="k"
    params: Identifier[379,380] name="c"
    body: BlockStatement[382,449]
      body[0]: ForStatement[385,431]
        init: VariableDeclaration[390,399] kind="var"
          declarations: VariableDeclarator[394,399]
            id: Identifier[394,395] name="n"
            init: Literal[398,399] value=0 raw="0"
        test: LogicalExpression[401,407] operator="&&"
          left: Identifier[401,402] name="c"
          right: Literal[406,407] value=0 raw="0"
        update: UpdateExpression[409,412] operator="++"
          argument: Identifier[409,410] name="n"
        body: BlockStatement[414,431]
          body: VariableDeclaration[418,428] kind="var"
            declarations: VariableDeclarator[422,427]
              id: Identifier[422,423] name="s"
              init: Identifier[426,427] name="n"
      body[1]: ReturnStatement[433,447]
        argument: ArrayExpression[440,446]
          elements[0]: Identifier[441,442] name="n"
          elements[1]: Identifier[444,445] name="s"
  body[7]: ExpressionStatement[450,543]
    expression: CallExpression[450,542]
      callee: MemberExpression[450,461]
        object: Identifier[450,457] name="console"
        property: Identifier[458,461] name="log"
      arguments[0]: Identifier[462,463] name="x"
      arguments[1]: Identifier[465,466] name="a"
      arguments[2]: Identifier[468,469] name="b"
      arguments[3]: Identifier[471,474] name="moo"
      arguments[4]: CallExpression[476,479]
        callee: Identifier[476,477] name="f"
      arguments[5]: CallExpression[481,484]
        callee: Identifier[481,482] name="g"
      arguments[6]: CallExpression[486,535]
        callee: Identifier[486,487] name="h"
        arguments: ObjectExpression[488,534]
          properties: Property[490,532] kind="get"
            key: Identifier[494,495] name="x"
            value: FunctionExpression[495,532]
              body: BlockStatement[498,532]
                body[0]: ExpressionStatement[500,520]
                  expression: CallExpression[500,519]
                    callee: MemberExpression[500,511]
                      object: Identifier[500,507] name="console"
                      property: Identifier[508,511] name="log"
                    arguments: Literal[512,518] value="read" raw="\"read\""
                body[1]: ReturnStatement[521,530]
                  argument: Literal[528,529] value=1 raw="1"
      arguments[7]: CallExpression[537,541]
        callee: Identifier[537,538] name="k"
        arguments: Literal[539,540] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var x;
while (x && 0) f();
for (var a = 1, b; a && (b || a) && 0; ++a) {
  f();
  var moo;
}
function f() {
  for (var i = 0; 0;) {
    var q;
  }
  return [i, q];
}
function g() {
  for (var j = 1; j && 0;) f();
  return j;
}
function h(probe) {
  for (;probe.x && 0;) {
    var r;
  }
  return r;
}
function k(c) {
  for (var n = 0; c && 0; n++) {
    var s = n;
  }
  return [n, s];
}
console.log(
  x,
  a,
  b,
  moo,
  f(),
  g(),
  h(
    {
      get x() {
        console.log("read");
        return 1;
      }
    }
  ),
  k(1)
);
```

## prints {"mode":"minify"}: code

```
var x;while(x&&0)f();for(var a=1,b;a&&(b||a)&&0;++a){f();var moo}function f(){for(var i=0;0;){var q}return[i,q]}function g(){for(var j=1;j&&0;)f();return j}function h(probe){for(;probe.x&&0;){var r}return r}function k(c){for(var n=0;c&&0;n++){var s=n}return[n,s]}console.log(x,a,b,moo,f(),g(),h({get x(){console.log("read");return 1}}),k(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x;var moo;var a=1,b;function f(){var i=0;return[i,void 0]}function g(){var j=1;return j}function h(probe){var r;probe.x}function k(c){var n=0;return[n,void 0]}console.log(x,a,b,moo,f(),g(),h({get x(){return console.log("read"),1}}),k());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var a=1,b;function f(){var r=0;return[r,void 0]}console.log(void 0,a,b,void 0,f(),function(){var r=1;return r}(),function(r){var o;r.x}({get x(){return console.log("read"),1}}),function(){var o=0;return[o,void 0]}());
```

## prints {"mode":"copy"}: code

```
// A loop whose test is known false and runs nothing prints its start alone.
var x;
while (x && 0) f();
for (var a = 1, b; a && (b || a) && 0; ++a) {
	f();
	var moo;
}
function f() {
	for (var i = 0; 0; ) {
		var q;
	}
	return [i, q];
}
function g() {
	for (var j = 1; j && 0; ) f();
	return j;
}
function h(probe) {
	for (; probe.x && 0; ) {
		var r;
	}
	return r;
}
function k(c) {
	for (var n = 0; c && 0; n++) {
		var s = n;
	}
	return [n, s];
}
console.log(x, a, b, moo, f(), g(), h({ get x() { console.log("read"); return 1; } }), k(1));

```
