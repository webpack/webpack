## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,153|76,153|74,76]// function[154,162] name[163,169] ([169,170] name[170,171] ,[171,172] name[173,174] )[174,175] {[176,177] name[179,180] +/-[181,182] name[183,184] ;[184,185] name[187,188] </>/<=/>=[189,190] name[191,192] ;[192,193] name[195,196] ==/!=/===/!==[197,199] name[200,201] ;[201,202] return[204,210] num[211,212] ;[212,213] }[214,215] function[216,224] name[225,231] ([231,232] name[232,233] )[233,234] {[235,236] name[238,239] +/-[240,241] num[242,244]=1n ;[244,245] return[247,253] num[254,255] ;[255,256] }[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,277] ([277,278] num[278,279] ,[279,280] num[281,282] )[282,283] ,[283,284] name[285,291] ([291,292] num[292,294]=1n )[294,295] )[295,296] ;[296,297] comment[298,371|300,371|298,300]// function[372,380] name[381,386] ([386,387] name[387,388] )[388,389] {[390,391] var[393,396] name[397,398] =[399,400] name[401,402] .[402,403] name[403,404] ;[404,405] var[407,410] name[411,412] =[413,414] name[415,416] .[416,417] name[417,418] ;[418,419] if[421,423] ([424,425] name[425,426] ==/!=/===/!==[427,429] null[430,434] ||[435,437] name[438,439] ==/!=/===/!==[440,442] null[443,447] )[447,448] return[449,455] num[456,457] ;[457,458] var[460,463] name[464,469] =[470,471] name[472,473] ==/!=/===/!==[474,477] num[478,479] ?[480,481] name[482,486] .[486,487] name[487,490] ([490,491] name[491,492] )[492,493] :[494,495] name[496,500] .[500,501] name[501,504] ([504,505] name[505,506] )[506,507] ;[507,508] var[510,513] name[514,518] =[519,520] name[521,522] </>/<=/>=[523,524] num[525,526] ?[527,528] +/-[529,530] num[530,531] :[532,533] num[534,535] ;[535,536] return[538,544] num[545,546] *[547,548] name[549,554] *[555,556] name[557,561] ;[561,562] }[563,564] name[565,572] .[572,573] name[573,576] ([576,577] name[577,582] ([582,583] {[583,584] name[585,586] :[586,587] num[588,589] ,[589,590] name[591,592] :[592,593] num[594,595] }[596,597] )[597,598] ,[598,599] name[600,605] ([605,606] {[606,607] name[608,609] :[609,610] num[611,612] ,[612,613] name[614,615] :[615,616] num[617,618] }[619,620] )[620,621] ,[621,622] name[623,628] ([628,629] {[629,630] name[631,632] :[632,633] num[634,635] }[636,637] )[637,638] )[638,639] ;[639,640] comment[641,718|643,718|641,643]// function[719,727] name[728,732] ([732,733] name[733,734] ,[734,735] name[736,737] ,[737,738] name[739,740] ,[740,741] name[742,743] )[743,744] {[745,746] var[748,751] name[752,753] =[754,755] name[756,757] ?[758,759] name[760,761] ([761,762] name[762,763] )[763,764] :[765,766] name[767,768] ([768,769] name[769,770] )[770,771] ;[771,772] return[774,780] new[781,784] name[785,786] ([786,787] )[787,788] ;[788,789] }[790,791] class[792,797] name[798,802] {[803,804] name[806,817] ([817,818] )[818,819] {[820,821] this[824,828] .[828,829] name[829,830] =[831,832] num[833,834] ;[834,835] }[837,838] }[839,840] name[841,848] .[848,849] name[849,852] ([852,853] name[853,857] ([857,858] num[858,859] ,[859,860] ([861,862] )[862,863] =>[864,866] name[867,871] ,[871,872] num[873,874] ,[874,875] num[876,877] )[877,878] .[878,879] name[879,880] )[880,881] ;[881,882] comment[883,954|885,954|883,885]// function[955,963] name[964,968] ([968,969] )[969,970] {[971,972] return[974,980] num[981,982] ;[982,983] }[984,985] function[986,994] name[995,999] ([999,1000] name[1000,1001] ,[1001,1002] name[1003,1004] )[1004,1005] {[1006,1007] if[1009,1011] ([1012,1013] name[1013,1014] )[1014,1015] return[1016,1022] name[1023,1024] ;[1024,1025] name[1027,1028] =[1029,1030] name[1031,1035] ([1035,1036] )[1036,1037] ;[1037,1038] return[1040,1046] name[1047,1048] ;[1048,1049] }[1050,1051] name[1052,1059] .[1059,1060] name[1060,1063] ([1063,1064] name[1064,1068] ([1068,1069] num[1069,1070] ,[1070,1071] num[1072,1073] )[1073,1074] ,[1074,1075] name[1076,1080] ([1080,1081] num[1081,1082] ,[1082,1083] num[1084,1085] )[1085,1086] )[1086,1087] ;[1087,1088] end=1089
```

## parses: tree

```
Program[0,1089] sourceType="module"
  body[0]: FunctionDeclaration[154,215]
    id: Identifier[163,169] name="unread"
    params[0]: Identifier[170,171] name="a"
    params[1]: Identifier[173,174] name="b"
    body: BlockStatement[176,215]
      body[0]: ExpressionStatement[179,185]
        expression: BinaryExpression[179,184] operator="+"
          left: Identifier[179,180] name="a"
          right: Identifier[183,184] name="b"
      body[1]: ExpressionStatement[187,193]
        expression: BinaryExpression[187,192] operator="<"
          left: Identifier[187,188] name="a"
          right: Identifier[191,192] name="b"
      body[2]: ExpressionStatement[195,202]
        expression: BinaryExpression[195,201] operator="=="
          left: Identifier[195,196] name="a"
          right: Identifier[200,201] name="b"
      body[3]: ReturnStatement[204,213]
        argument: Literal[211,212] value=1 raw="1"
  body[1]: FunctionDeclaration[216,258]
    id: Identifier[225,231] name="bigint"
    params: Identifier[232,233] name="a"
    body: BlockStatement[235,258]
      body[0]: ExpressionStatement[238,245]
        expression: BinaryExpression[238,244] operator="+"
          left: Identifier[238,239] name="a"
          right: Literal[242,244] value=1n raw="1n"
      body[1]: ReturnStatement[247,256]
        argument: Literal[254,255] value=2 raw="2"
  body[2]: ExpressionStatement[259,297]
    expression: CallExpression[259,296]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments[0]: CallExpression[271,283]
        callee: Identifier[271,277] name="unread"
        arguments[0]: Literal[278,279] value=1 raw="1"
        arguments[1]: Literal[281,282] value=2 raw="2"
      arguments[1]: CallExpression[285,295]
        callee: Identifier[285,291] name="bigint"
        arguments: Literal[292,294] value=1n raw="1n"
  body[3]: FunctionDeclaration[372,564]
    id: Identifier[381,386] name="wheel"
    params: Identifier[387,388] name="e"
    body: BlockStatement[390,564]
      body[0]: VariableDeclaration[393,405] kind="var"
        declarations: VariableDeclarator[397,404]
          id: Identifier[397,398] name="x"
          init: MemberExpression[401,404]
            object: Identifier[401,402] name="e"
            property: Identifier[403,404] name="x"
      body[1]: VariableDeclaration[407,419] kind="var"
        declarations: VariableDeclarator[411,418]
          id: Identifier[411,412] name="y"
          init: MemberExpression[415,418]
            object: Identifier[415,416] name="e"
            property: Identifier[417,418] name="y"
      body[2]: IfStatement[421,458]
        test: LogicalExpression[425,447] operator="||"
          left: BinaryExpression[425,434] operator="=="
            left: Identifier[425,426] name="x"
            right: Literal[430,434] raw="null"
          right: BinaryExpression[438,447] operator="=="
            left: Identifier[438,439] name="y"
            right: Literal[443,447] raw="null"
        consequent: ReturnStatement[449,458]
          argument: Literal[456,457] value=0 raw="0"
      body[3]: VariableDeclaration[460,508] kind="var"
        declarations: VariableDeclarator[464,507]
          id: Identifier[464,469] name="delta"
          init: ConditionalExpression[472,507]
            test: BinaryExpression[472,479] operator="!=="
              left: Identifier[472,473] name="y"
              right: Literal[478,479] value=0 raw="0"
            consequent: CallExpression[482,493]
              callee: MemberExpression[482,490]
                object: Identifier[482,486] name="Math"
                property: Identifier[487,490] name="abs"
              arguments: Identifier[491,492] name="y"
            alternate: CallExpression[496,507]
              callee: MemberExpression[496,504]
                object: Identifier[496,500] name="Math"
                property: Identifier[501,504] name="abs"
              arguments: Identifier[505,506] name="x"
      body[4]: VariableDeclaration[510,536] kind="var"
        declarations: VariableDeclarator[514,535]
          id: Identifier[514,518] name="sign"
          init: ConditionalExpression[521,535]
            test: BinaryExpression[521,526] operator=">"
              left: Identifier[521,522] name="y"
              right: Literal[525,526] value=0 raw="0"
            consequent: UnaryExpression[529,531] prefix operator="-"
              argument: Literal[530,531] value=1 raw="1"
            alternate: Literal[534,535] value=1 raw="1"
      body[5]: ReturnStatement[538,562]
        argument: BinaryExpression[545,561] operator="*"
          left: BinaryExpression[545,554] operator="*"
            left: Literal[545,546] value=3 raw="3"
            right: Identifier[549,554] name="delta"
          right: Identifier[557,561] name="sign"
  body[4]: ExpressionStatement[565,640]
    expression: CallExpression[565,639]
      callee: MemberExpression[565,576]
        object: Identifier[565,572] name="console"
        property: Identifier[573,576] name="log"
      arguments[0]: CallExpression[577,598]
        callee: Identifier[577,582] name="wheel"
        arguments: ObjectExpression[583,597]
          properties[0]: Property[585,589] kind="init"
            key: Identifier[585,586] name="x"
            value: Literal[588,589] value=1 raw="1"
          properties[1]: Property[591,595] kind="init"
            key: Identifier[591,592] name="y"
            value: Literal[594,595] value=0 raw="0"
      arguments[1]: CallExpression[600,621]
        callee: Identifier[600,605] name="wheel"
        arguments: ObjectExpression[606,620]
          properties[0]: Property[608,612] kind="init"
            key: Identifier[608,609] name="x"
            value: Literal[611,612] value=1 raw="1"
          properties[1]: Property[614,618] kind="init"
            key: Identifier[614,615] name="y"
            value: Literal[617,618] value=2 raw="2"
      arguments[2]: CallExpression[623,638]
        callee: Identifier[623,628] name="wheel"
        arguments: ObjectExpression[629,637]
          properties: Property[631,635] kind="init"
            key: Identifier[631,632] name="y"
            value: Literal[634,635] value=1 raw="1"
  body[5]: FunctionDeclaration[719,791]
    id: Identifier[728,732] name="make"
    params[0]: Identifier[733,734] name="t"
    params[1]: Identifier[736,737] name="f"
    params[2]: Identifier[739,740] name="a"
    params[3]: Identifier[742,743] name="b"
    body: BlockStatement[745,791]
      body[0]: VariableDeclaration[748,772] kind="var"
        declarations: VariableDeclarator[752,771]
          id: Identifier[752,753] name="x"
          init: ConditionalExpression[756,771]
            test: Identifier[756,757] name="t"
            consequent: CallExpression[760,764]
              callee: Identifier[760,761] name="f"
              arguments: Identifier[762,763] name="a"
            alternate: CallExpression[767,771]
              callee: Identifier[767,768] name="f"
              arguments: Identifier[769,770] name="b"
      body[1]: ReturnStatement[774,789]
        argument: NewExpression[781,788]
          callee: Identifier[785,786] name="x"
  body[6]: ClassDeclaration[792,840]
    id: Identifier[798,802] name="Made"
    body: ClassBody[803,840]
      body: MethodDefinition[806,838] kind="constructor"
        key: Identifier[806,817] name="constructor"
        value: FunctionExpression[817,838]
          body: BlockStatement[820,838]
            body: ExpressionStatement[824,835]
              expression: AssignmentExpression[824,834] operator="="
                left: MemberExpression[824,830]
                  object: ThisExpression[824,828]
                  property: Identifier[829,830] name="k"
                right: Literal[833,834] value=1 raw="1"
  body[7]: ExpressionStatement[841,882]
    expression: CallExpression[841,881]
      callee: MemberExpression[841,852]
        object: Identifier[841,848] name="console"
        property: Identifier[849,852] name="log"
      arguments: MemberExpression[853,880]
        object: CallExpression[853,878]
          callee: Identifier[853,857] name="make"
          arguments[0]: Literal[858,859] value=1 raw="1"
          arguments[1]: ArrowFunctionExpression[861,871] expression
            body: Identifier[867,871] name="Made"
          arguments[2]: Literal[873,874] value=1 raw="1"
          arguments[3]: Literal[876,877] value=2 raw="2"
        property: Identifier[879,880] name="k"
  body[8]: FunctionDeclaration[955,985]
    id: Identifier[964,968] name="nine"
    body: BlockStatement[971,985]
      body: ReturnStatement[974,983]
        argument: Literal[981,982] value=9 raw="9"
  body[9]: FunctionDeclaration[986,1051]
    id: Identifier[995,999] name="keep"
    params[0]: Identifier[1000,1001] name="t"
    params[1]: Identifier[1003,1004] name="x"
    body: BlockStatement[1006,1051]
      body[0]: IfStatement[1009,1025]
        test: Identifier[1013,1014] name="t"
        consequent: ReturnStatement[1016,1025]
          argument: Identifier[1023,1024] name="x"
      body[1]: ExpressionStatement[1027,1038]
        expression: AssignmentExpression[1027,1037] operator="="
          left: Identifier[1027,1028] name="x"
          right: CallExpression[1031,1037]
            callee: Identifier[1031,1035] name="nine"
      body[2]: ReturnStatement[1040,1049]
        argument: Identifier[1047,1048] name="x"
  body[10]: ExpressionStatement[1052,1088]
    expression: CallExpression[1052,1087]
      callee: MemberExpression[1052,1063]
        object: Identifier[1052,1059] name="console"
        property: Identifier[1060,1063] name="log"
      arguments[0]: CallExpression[1064,1074]
        callee: Identifier[1064,1068] name="keep"
        arguments[0]: Literal[1069,1070] value=1 raw="1"
        arguments[1]: Literal[1072,1073] value=5 raw="5"
      arguments[1]: CallExpression[1076,1086]
        callee: Identifier[1076,1080] name="keep"
        arguments[0]: Literal[1081,1082] value=0 raw="0"
        arguments[1]: Literal[1084,1085] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function unread(a, b) {
  a + b;
  a < b;
  a == b;
  return 1;
}
function bigint(a) {
  a + 1n;
  return 2;
}
console.log(unread(1, 2), bigint(1n));
function wheel(e) {
  var x = e.x;
  var y = e.y;
  if (x == null || y == null) return 0;
  var delta = y !== 0 ? Math.abs(y) : Math.abs(x);
  var sign = y > 0 ? -1 : 1;
  return 3 * delta * sign;
}
console.log(wheel({ x: 1, y: 0 }), wheel({ x: 1, y: 2 }), wheel({ y: 1 }));
function make(t, f, a, b) {
  var x = t ? f(a) : f(b);
  return new x;
}
class Made {
  constructor() {
    this.k = 1;
  }
}
console.log(make(1, () => Made, 1, 2).k);
function nine() {
  return 9;
}
function keep(t, x) {
  if (t) return x;
  x = nine();
  return x;
}
console.log(keep(1, 5), keep(0, 5));
```

## prints {"mode":"minify"}: code

```
function unread(a,b){a+b;a<b;a==b;return 1}function bigint(a){a+1n;return 2}console.log(unread(1,2),bigint(1n));function wheel(e){var x=e.x;var y=e.y;if(x==null||y==null)return 0;var delta=y!==0?Math.abs(y):Math.abs(x);var sign=y>0?-1:1;return 3*delta*sign}console.log(wheel({x:1,y:0}),wheel({x:1,y:2}),wheel({y:1}));function make(t,f,a,b){var x=t?f(a):f(b);return new x}class Made{constructor(){this.k=1}}console.log(make(1,()=>Made,1,2).k);function nine(){return 9}function keep(t,x){if(t)return x;x=nine();return x}console.log(keep(1,5),keep(0,5));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function unread(a,b){return a==b,1}function bigint(a){return a+1n,2}console.log(unread(1,2),bigint(1n));function wheel(e){var x=e.x,y=e.y;return x==null||y==null?0:3*Math.abs(y!==0?y:x)*(y>0?-1:1)}console.log(wheel({x:1,y:0}),wheel({x:1,y:2}),wheel({y:1}));function make(t,f,a,b){return new(f(t?a:b))}class Made{constructor(){this.k=1}}console.log(make(1,()=>Made,1,2).k);function nine(){return 9}function keep(t,x){return t?x:x=nine()}console.log(keep(1,5),keep(0,5));
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
function unread(a,b){return a+b,a<b,a==b,1}function bigint(a){return a+1n,2}console.log(unread(1,2),bigint(1n));function wheel(e){var x=e.x,y=e.y;if(x==null||y==null)return 0;var delta=Math.abs(y!==0?y:x),sign=y>0?-1:1;return 3*delta*sign}console.log(wheel({x:1,y:0}),wheel({x:1,y:2}),wheel({y:1}));function make(t,f,a,b){return new(f(t?a:b))}class Made{constructor(){this.k=1}}console.log(make(1,()=>Made,1,2).k);function nine(){return 9}function keep(t,x){return t?x:x=nine()}console.log(keep(1,5),keep(0,5));
```

## prints {"mode":"minify","compress":{}}: code

```
function unread(e,n){return e==n,1}function bigint(e){return e+1n,2}console.log(unread(1,2),bigint(1n));function wheel(e){var n=e.x,t=e.y;return n==null||t==null?0:3*Math.abs(t!==0?t:n)*(t>0?-1:1)}console.log(wheel({x:1,y:0}),wheel({x:1,y:2}),wheel({y:1}));function make(e,n,t,a){return new(n(e?t:a))}class Made{constructor(){this.k=1}}console.log(make(1,()=>Made,1,2).k);function nine(){return 9}function keep(e,n){return e?n:n=nine()}console.log(keep(1,5),keep(0,5));
```

## prints {"mode":"copy"}: code

```
// Unless `pure_conversions` is false no `valueOf` or `toString` runs, as
// terser and swc assume, so an unread operation drops; a bigint mix may throw.
function unread(a, b) {
	a + b;
	a < b;
	a == b;
	return 1;
}
function bigint(a) {
	a + 1n;
	return 2;
}
console.log(unread(1, 2), bigint(1n));
// Its values collapse into the `return`, which then pairs with the `if`.
function wheel(e) {
	var x = e.x;
	var y = e.y;
	if (x == null || y == null) return 0;
	var delta = y !== 0 ? Math.abs(y) : Math.abs(x);
	var sign = y > 0 ? -1 : 1;
	return 3 * delta * sign;
}
console.log(wheel({ x: 1, y: 0 }), wheel({ x: 1, y: 2 }), wheel({ y: 1 }));
// `new` constructs what the merged call returns, so it stays in parentheses.
function make(t, f, a, b) {
	var x = t ? f(a) : f(b);
	return new x();
}
class Made {
	constructor() {
		this.k = 1;
	}
}
console.log(make(1, () => Made, 1, 2).k);
// The last `return` reads what collapsed into it, so the exits differ.
function nine() {
	return 9;
}
function keep(t, x) {
	if (t) return x;
	x = nine();
	return x;
}
console.log(keep(1, 5), keep(0, 5));

```
