## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,18] ,[18,19] name[20,23] ,[23,24] name[25,29] ,[29,30] name[31,34] ,[34,35] name[36,39] ,[39,40] name[41,44] ,[44,45] name[46,50] )[50,51] {[52,53] if[55,57] ([58,59] !/~[59,60] ([60,61] name[61,64] instanceof[65,75] name[76,79] )[79,80] ||[81,83] name[84,88] )[88,89] {[90,91] name[94,98] =[99,100] null[101,105] ;[105,106] }[108,109] else[110,114] if[115,117] ([118,119] name[119,122] ||[123,125] !/~[126,127] ([127,128] name[128,131] &&[132,134] name[135,138] )[138,139] )[139,140] {[141,142] if[145,147] ([148,149] name[149,152] ([152,153] )[153,154] )[154,155] name[156,160] =[161,162] null[163,167] ;[167,168] }[170,171] return[173,179] name[180,184] ;[184,185] }[186,187] for[188,191] ([192,193] var[193,196] name[197,201] name[202,204] [[205,206] true[206,210] ,[210,211] false[212,217] ][217,218] )[218,219] name[221,228] .[228,229] name[229,232] ([232,233] name[236,241] ([241,242] {[242,243] }[243,244] ,[244,245] name[246,252] ,[252,253] name[254,258] ,[258,259] false[260,265] ,[265,266] false[267,272] ,[272,273] ([274,275] )[275,276] =>[277,279] ([280,281] name[281,288] .[288,289] name[289,292] ([292,293] string[293,298|294,297]="baz" )[298,299] ,[299,300] false[301,306] )[306,307] ,[307,308] num[309,310] )[310,311] )[313,314] ;[314,315] function[316,324] name[325,331] ([331,332] name[332,333] ,[333,334] name[335,336] ,[336,337] name[338,343] )[343,344] {[345,346] if[348,350] ([351,352] name[352,353] )[353,354] name[355,360] =[361,362] num[363,364] ;[364,365] else[367,371] if[372,374] ([375,376] name[376,377] )[377,378] name[379,384] =[385,386] num[387,388] ;[388,389] return[391,397] name[398,403] ;[403,404] }[405,406] name[407,414] .[414,415] name[415,418] ([418,419] name[419,425] ([425,426] false[426,431] ,[431,432] true[433,437] ,[437,438] num[439,440] )[440,441] ,[441,442] name[443,449] ([449,450] false[450,455] ,[455,456] false[457,462] ,[462,463] num[464,465] )[465,466] )[466,467] ;[467,468] end=469
```

## parses: tree

```
Program[0,469] sourceType="module"
  body[0]: FunctionDeclaration[0,187]
    id: Identifier[9,14] name="guard"
    params[0]: Identifier[15,18] name="foo"
    params[1]: Identifier[20,23] name="Var"
    params[2]: Identifier[25,29] name="open"
    params[3]: Identifier[31,34] name="que"
    params[4]: Identifier[36,39] name="bar"
    params[5]: Identifier[41,44] name="baz"
    params[6]: Identifier[46,50] name="arg0"
    body: BlockStatement[52,187]
      body[0]: IfStatement[55,171]
        test: LogicalExpression[59,88] operator="||"
          left: UnaryExpression[59,80] prefix operator="!"
            argument: BinaryExpression[61,79] operator="instanceof"
              left: Identifier[61,64] name="foo"
              right: Identifier[76,79] name="Var"
          right: Identifier[84,88] name="open"
        consequent: BlockStatement[90,109]
          body: ExpressionStatement[94,106]
            expression: AssignmentExpression[94,105] operator="="
              left: Identifier[94,98] name="arg0"
              right: Literal[101,105] raw="null"
        alternate: IfStatement[115,171]
          test: LogicalExpression[119,139] operator="||"
            left: Identifier[119,122] name="que"
            right: UnaryExpression[126,139] prefix operator="!"
              argument: LogicalExpression[128,138] operator="&&"
                left: Identifier[128,131] name="foo"
                right: Identifier[135,138] name="bar"
          consequent: BlockStatement[141,171]
            body: IfStatement[145,168]
              test: CallExpression[149,154]
                callee: Identifier[149,152] name="baz"
              consequent: ExpressionStatement[156,168]
                expression: AssignmentExpression[156,167] operator="="
                  left: Identifier[156,160] name="arg0"
                  right: Literal[163,167] raw="null"
      body[1]: ReturnStatement[173,185]
        argument: Identifier[180,184] name="arg0"
  body[1]: ForOfStatement[188,315]
    left: VariableDeclaration[193,201] kind="var"
      declarations: VariableDeclarator[197,201]
        id: Identifier[197,201] name="open"
    right: ArrayExpression[205,218]
      elements[0]: Literal[206,210] value=true raw="true"
      elements[1]: Literal[212,217] value=false raw="false"
    body: ExpressionStatement[221,315]
      expression: CallExpression[221,314]
        callee: MemberExpression[221,232]
          object: Identifier[221,228] name="console"
          property: Identifier[229,232] name="log"
        arguments: CallExpression[236,311]
          callee: Identifier[236,241] name="guard"
          arguments[0]: ObjectExpression[242,244]
          arguments[1]: Identifier[246,252] name="Object"
          arguments[2]: Identifier[254,258] name="open"
          arguments[3]: Literal[260,265] value=false raw="false"
          arguments[4]: Literal[267,272] value=false raw="false"
          arguments[5]: ArrowFunctionExpression[274,307] expression
            body: SequenceExpression[281,306]
              expressions[0]: CallExpression[281,299]
                callee: MemberExpression[281,292]
                  object: Identifier[281,288] name="console"
                  property: Identifier[289,292] name="log"
                arguments: Literal[293,298] value="baz" raw="\"baz\""
              expressions[1]: Literal[301,306] value=false raw="false"
          arguments[6]: Literal[309,310] value=1 raw="1"
  body[2]: FunctionDeclaration[316,406]
    id: Identifier[325,331] name="simple"
    params[0]: Identifier[332,333] name="a"
    params[1]: Identifier[335,336] name="b"
    params[2]: Identifier[338,343] name="value"
    body: BlockStatement[345,406]
      body[0]: IfStatement[348,389]
        test: Identifier[352,353] name="a"
        consequent: ExpressionStatement[355,365]
          expression: AssignmentExpression[355,364] operator="="
            left: Identifier[355,360] name="value"
            right: Literal[363,364] value=1 raw="1"
        alternate: IfStatement[372,389]
          test: Identifier[376,377] name="b"
          consequent: ExpressionStatement[379,389]
            expression: AssignmentExpression[379,388] operator="="
              left: Identifier[379,384] name="value"
              right: Literal[387,388] value=1 raw="1"
      body[1]: ReturnStatement[391,404]
        argument: Identifier[398,403] name="value"
  body[3]: ExpressionStatement[407,468]
    expression: CallExpression[407,467]
      callee: MemberExpression[407,418]
        object: Identifier[407,414] name="console"
        property: Identifier[415,418] name="log"
      arguments[0]: CallExpression[419,441]
        callee: Identifier[419,425] name="simple"
        arguments[0]: Literal[426,431] value=false raw="false"
        arguments[1]: Literal[433,437] value=true raw="true"
        arguments[2]: Literal[439,440] value=0 raw="0"
      arguments[1]: CallExpression[443,466]
        callee: Identifier[443,449] name="simple"
        arguments[0]: Literal[450,455] value=false raw="false"
        arguments[1]: Literal[457,462] value=false raw="false"
        arguments[2]: Literal[464,465] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function guard(foo, Var, open, que, bar, baz, arg0) {
  if (!(foo instanceof Var) || open) {
    arg0 = null;
  } else if (que || !(foo && bar)) {
    if (baz()) arg0 = null;
  }
  return arg0;
}
for (var open of [true, false]) console.log(
  guard({}, Object, open, false, false, () => (console.log("baz"), false), 1)
);
function simple(a, b, value) {
  if (a) value = 1; else if (b) value = 1;
  return value;
}
console.log(simple(false, true, 0), simple(false, false, 0));
```

## prints {"mode":"minify"}: code

```
function guard(foo,Var,open,que,bar,baz,arg0){if(!(foo instanceof Var)||open){arg0=null}else if(que||!(foo&&bar)){if(baz())arg0=null}return arg0}for(var open of[true,false])console.log(guard({},Object,open,false,false,()=>(console.log("baz"),false),1));function simple(a,b,value){if(a)value=1;else if(b)value=1;return value}console.log(simple(false,true,0),simple(false,false,0));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function guard(foo,Var,open,que,bar,baz,arg0){if(!(foo instanceof Var)||open||(que||!foo||!bar)&&baz())arg0=null;return arg0}for(var open of[!0,!1])console.log(guard({},Object,open,!1,!1,()=>(console.log(`baz`),!1),1));function simple(a,b,value){return a?value=1:b&&(value=1),value}console.log(simple(!1,!0,0),simple(!1,!1,0));
```

## prints {"mode":"minify","compress":{"conditionals":false},"mangle":false}: code

```
function guard(foo,Var,open,que,bar,baz,arg0){if(!(foo instanceof Var)||open||(que||!foo||!bar)&&baz())arg0=null;return arg0}for(var open of[!0,!1])console.log(guard({},Object,open,!1,!1,()=>(console.log("baz"),!1),1));function simple(a,b,value){if(a)value=1;else b&&(value=1);return value}console.log(simple(!1,!0,0),simple(!1,!1,0));
```

## prints {"mode":"copy"}: code

```
function guard(foo, Var, open, que, bar, baz, arg0) {
	if (!(foo instanceof Var) || open) {
		arg0 = null;
	} else if (que || !(foo && bar)) {
		if (baz()) arg0 = null;
	}
	return arg0;
}
for (var open of [true, false])
	console.log(
		guard({}, Object, open, false, false, () => (console.log("baz"), false), 1)
	);
function simple(a, b, value) {
	if (a) value = 1;
	else if (b) value = 1;
	return value;
}
console.log(simple(false, true, 0), simple(false, false, 0));

```
