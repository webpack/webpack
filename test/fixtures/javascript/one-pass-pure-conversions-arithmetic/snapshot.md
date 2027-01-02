## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,155|79,155|77,79]// function[156,164] name[165,171] ([171,172] name[172,173] ,[173,174] name[175,176] )[176,177] {[178,179] name[181,182] +/-[183,184] name[185,186] ;[186,187] name[189,190] </>/<=/>=[191,192] name[193,194] ;[194,195] name[197,198] ==/!=/===/!==[199,201] name[202,203] ;[203,204] return[206,212] num[213,214] ;[214,215] }[216,217] function[218,226] name[227,233] ([233,234] name[234,235] )[235,236] {[237,238] name[240,241] +/-[242,243] num[244,246]=1n ;[246,247] return[249,255] num[256,257] ;[257,258] }[259,260] name[261,268] .[268,269] name[269,272] ([272,273] name[273,279] ([279,280] num[280,281] ,[281,282] num[283,284] )[284,285] ,[285,286] name[287,293] ([293,294] num[294,296]=1n )[296,297] )[297,298] ;[298,299] comment[300,373|302,373|300,302]// function[374,382] name[383,388] ([388,389] name[389,390] )[390,391] {[392,393] var[395,398] name[399,400] =[401,402] name[403,404] .[404,405] name[405,406] ;[406,407] var[409,412] name[413,414] =[415,416] name[417,418] .[418,419] name[419,420] ;[420,421] if[423,425] ([426,427] name[427,428] ==/!=/===/!==[429,431] null[432,436] ||[437,439] name[440,441] ==/!=/===/!==[442,444] null[445,449] )[449,450] return[451,457] num[458,459] ;[459,460] var[462,465] name[466,471] =[472,473] name[474,475] ==/!=/===/!==[476,479] num[480,481] ?[482,483] name[484,488] .[488,489] name[489,492] ([492,493] name[493,494] )[494,495] :[496,497] name[498,502] .[502,503] name[503,506] ([506,507] name[507,508] )[508,509] ;[509,510] var[512,515] name[516,520] =[521,522] name[523,524] </>/<=/>=[525,526] num[527,528] ?[529,530] +/-[531,532] num[532,533] :[534,535] num[536,537] ;[537,538] return[540,546] num[547,548] *[549,550] name[551,556] *[557,558] name[559,563] ;[563,564] }[565,566] name[567,574] .[574,575] name[575,578] ([578,579] name[579,584] ([584,585] {[585,586] name[587,588] :[588,589] num[590,591] ,[591,592] name[593,594] :[594,595] num[596,597] }[598,599] )[599,600] ,[600,601] name[602,607] ([607,608] {[608,609] name[610,611] :[611,612] num[613,614] ,[614,615] name[616,617] :[617,618] num[619,620] }[621,622] )[622,623] ,[623,624] name[625,630] ([630,631] {[631,632] name[633,634] :[634,635] num[636,637] }[638,639] )[639,640] )[640,641] ;[641,642] comment[643,720|645,720|643,645]// function[721,729] name[730,734] ([734,735] name[735,736] ,[736,737] name[738,739] ,[739,740] name[741,742] ,[742,743] name[744,745] )[745,746] {[747,748] var[750,753] name[754,755] =[756,757] name[758,759] ?[760,761] name[762,763] ([763,764] name[764,765] )[765,766] :[767,768] name[769,770] ([770,771] name[771,772] )[772,773] ;[773,774] return[776,782] new[783,786] name[787,788] ([788,789] )[789,790] ;[790,791] }[792,793] class[794,799] name[800,804] {[805,806] name[808,819] ([819,820] )[820,821] {[822,823] this[826,830] .[830,831] name[831,832] =[833,834] num[835,836] ;[836,837] }[839,840] }[841,842] name[843,850] .[850,851] name[851,854] ([854,855] name[855,859] ([859,860] num[860,861] ,[861,862] ([863,864] )[864,865] =>[866,868] name[869,873] ,[873,874] num[875,876] ,[876,877] num[878,879] )[879,880] .[880,881] name[881,882] )[882,883] ;[883,884] comment[885,956|887,956|885,887]// function[957,965] name[966,970] ([970,971] )[971,972] {[973,974] return[976,982] num[983,984] ;[984,985] }[986,987] function[988,996] name[997,1001] ([1001,1002] name[1002,1003] ,[1003,1004] name[1005,1006] )[1006,1007] {[1008,1009] if[1011,1013] ([1014,1015] name[1015,1016] )[1016,1017] return[1018,1024] name[1025,1026] ;[1026,1027] name[1029,1030] =[1031,1032] name[1033,1037] ([1037,1038] )[1038,1039] ;[1039,1040] return[1042,1048] name[1049,1050] ;[1050,1051] }[1052,1053] name[1054,1061] .[1061,1062] name[1062,1065] ([1065,1066] name[1066,1070] ([1070,1071] num[1071,1072] ,[1072,1073] num[1074,1075] )[1075,1076] ,[1076,1077] name[1078,1082] ([1082,1083] num[1083,1084] ,[1084,1085] num[1086,1087] )[1087,1088] )[1088,1089] ;[1089,1090] end=1091
```

## parses: tree

```
Program[0,1091] sourceType="module"
  body[0]: FunctionDeclaration[156,217]
    id: Identifier[165,171] name="unread"
    params[0]: Identifier[172,173] name="a"
    params[1]: Identifier[175,176] name="b"
    body: BlockStatement[178,217]
      body[0]: ExpressionStatement[181,187]
        expression: BinaryExpression[181,186] operator="+"
          left: Identifier[181,182] name="a"
          right: Identifier[185,186] name="b"
      body[1]: ExpressionStatement[189,195]
        expression: BinaryExpression[189,194] operator="<"
          left: Identifier[189,190] name="a"
          right: Identifier[193,194] name="b"
      body[2]: ExpressionStatement[197,204]
        expression: BinaryExpression[197,203] operator="=="
          left: Identifier[197,198] name="a"
          right: Identifier[202,203] name="b"
      body[3]: ReturnStatement[206,215]
        argument: Literal[213,214] value=1 raw="1"
  body[1]: FunctionDeclaration[218,260]
    id: Identifier[227,233] name="bigint"
    params: Identifier[234,235] name="a"
    body: BlockStatement[237,260]
      body[0]: ExpressionStatement[240,247]
        expression: BinaryExpression[240,246] operator="+"
          left: Identifier[240,241] name="a"
          right: Literal[244,246] value=1n raw="1n"
      body[1]: ReturnStatement[249,258]
        argument: Literal[256,257] value=2 raw="2"
  body[2]: ExpressionStatement[261,299]
    expression: CallExpression[261,298]
      callee: MemberExpression[261,272]
        object: Identifier[261,268] name="console"
        property: Identifier[269,272] name="log"
      arguments[0]: CallExpression[273,285]
        callee: Identifier[273,279] name="unread"
        arguments[0]: Literal[280,281] value=1 raw="1"
        arguments[1]: Literal[283,284] value=2 raw="2"
      arguments[1]: CallExpression[287,297]
        callee: Identifier[287,293] name="bigint"
        arguments: Literal[294,296] value=1n raw="1n"
  body[3]: FunctionDeclaration[374,566]
    id: Identifier[383,388] name="wheel"
    params: Identifier[389,390] name="e"
    body: BlockStatement[392,566]
      body[0]: VariableDeclaration[395,407] kind="var"
        declarations: VariableDeclarator[399,406]
          id: Identifier[399,400] name="x"
          init: MemberExpression[403,406]
            object: Identifier[403,404] name="e"
            property: Identifier[405,406] name="x"
      body[1]: VariableDeclaration[409,421] kind="var"
        declarations: VariableDeclarator[413,420]
          id: Identifier[413,414] name="y"
          init: MemberExpression[417,420]
            object: Identifier[417,418] name="e"
            property: Identifier[419,420] name="y"
      body[2]: IfStatement[423,460]
        test: LogicalExpression[427,449] operator="||"
          left: BinaryExpression[427,436] operator="=="
            left: Identifier[427,428] name="x"
            right: Literal[432,436] raw="null"
          right: BinaryExpression[440,449] operator="=="
            left: Identifier[440,441] name="y"
            right: Literal[445,449] raw="null"
        consequent: ReturnStatement[451,460]
          argument: Literal[458,459] value=0 raw="0"
      body[3]: VariableDeclaration[462,510] kind="var"
        declarations: VariableDeclarator[466,509]
          id: Identifier[466,471] name="delta"
          init: ConditionalExpression[474,509]
            test: BinaryExpression[474,481] operator="!=="
              left: Identifier[474,475] name="y"
              right: Literal[480,481] value=0 raw="0"
            consequent: CallExpression[484,495]
              callee: MemberExpression[484,492]
                object: Identifier[484,488] name="Math"
                property: Identifier[489,492] name="abs"
              arguments: Identifier[493,494] name="y"
            alternate: CallExpression[498,509]
              callee: MemberExpression[498,506]
                object: Identifier[498,502] name="Math"
                property: Identifier[503,506] name="abs"
              arguments: Identifier[507,508] name="x"
      body[4]: VariableDeclaration[512,538] kind="var"
        declarations: VariableDeclarator[516,537]
          id: Identifier[516,520] name="sign"
          init: ConditionalExpression[523,537]
            test: BinaryExpression[523,528] operator=">"
              left: Identifier[523,524] name="y"
              right: Literal[527,528] value=0 raw="0"
            consequent: UnaryExpression[531,533] prefix operator="-"
              argument: Literal[532,533] value=1 raw="1"
            alternate: Literal[536,537] value=1 raw="1"
      body[5]: ReturnStatement[540,564]
        argument: BinaryExpression[547,563] operator="*"
          left: BinaryExpression[547,556] operator="*"
            left: Literal[547,548] value=3 raw="3"
            right: Identifier[551,556] name="delta"
          right: Identifier[559,563] name="sign"
  body[4]: ExpressionStatement[567,642]
    expression: CallExpression[567,641]
      callee: MemberExpression[567,578]
        object: Identifier[567,574] name="console"
        property: Identifier[575,578] name="log"
      arguments[0]: CallExpression[579,600]
        callee: Identifier[579,584] name="wheel"
        arguments: ObjectExpression[585,599]
          properties[0]: Property[587,591] kind="init"
            key: Identifier[587,588] name="x"
            value: Literal[590,591] value=1 raw="1"
          properties[1]: Property[593,597] kind="init"
            key: Identifier[593,594] name="y"
            value: Literal[596,597] value=0 raw="0"
      arguments[1]: CallExpression[602,623]
        callee: Identifier[602,607] name="wheel"
        arguments: ObjectExpression[608,622]
          properties[0]: Property[610,614] kind="init"
            key: Identifier[610,611] name="x"
            value: Literal[613,614] value=1 raw="1"
          properties[1]: Property[616,620] kind="init"
            key: Identifier[616,617] name="y"
            value: Literal[619,620] value=2 raw="2"
      arguments[2]: CallExpression[625,640]
        callee: Identifier[625,630] name="wheel"
        arguments: ObjectExpression[631,639]
          properties: Property[633,637] kind="init"
            key: Identifier[633,634] name="y"
            value: Literal[636,637] value=1 raw="1"
  body[5]: FunctionDeclaration[721,793]
    id: Identifier[730,734] name="make"
    params[0]: Identifier[735,736] name="t"
    params[1]: Identifier[738,739] name="f"
    params[2]: Identifier[741,742] name="a"
    params[3]: Identifier[744,745] name="b"
    body: BlockStatement[747,793]
      body[0]: VariableDeclaration[750,774] kind="var"
        declarations: VariableDeclarator[754,773]
          id: Identifier[754,755] name="x"
          init: ConditionalExpression[758,773]
            test: Identifier[758,759] name="t"
            consequent: CallExpression[762,766]
              callee: Identifier[762,763] name="f"
              arguments: Identifier[764,765] name="a"
            alternate: CallExpression[769,773]
              callee: Identifier[769,770] name="f"
              arguments: Identifier[771,772] name="b"
      body[1]: ReturnStatement[776,791]
        argument: NewExpression[783,790]
          callee: Identifier[787,788] name="x"
  body[6]: ClassDeclaration[794,842]
    id: Identifier[800,804] name="Made"
    body: ClassBody[805,842]
      body: MethodDefinition[808,840] kind="constructor"
        key: Identifier[808,819] name="constructor"
        value: FunctionExpression[819,840]
          body: BlockStatement[822,840]
            body: ExpressionStatement[826,837]
              expression: AssignmentExpression[826,836] operator="="
                left: MemberExpression[826,832]
                  object: ThisExpression[826,830]
                  property: Identifier[831,832] name="k"
                right: Literal[835,836] value=1 raw="1"
  body[7]: ExpressionStatement[843,884]
    expression: CallExpression[843,883]
      callee: MemberExpression[843,854]
        object: Identifier[843,850] name="console"
        property: Identifier[851,854] name="log"
      arguments: MemberExpression[855,882]
        object: CallExpression[855,880]
          callee: Identifier[855,859] name="make"
          arguments[0]: Literal[860,861] value=1 raw="1"
          arguments[1]: ArrowFunctionExpression[863,873] expression
            body: Identifier[869,873] name="Made"
          arguments[2]: Literal[875,876] value=1 raw="1"
          arguments[3]: Literal[878,879] value=2 raw="2"
        property: Identifier[881,882] name="k"
  body[8]: FunctionDeclaration[957,987]
    id: Identifier[966,970] name="nine"
    body: BlockStatement[973,987]
      body: ReturnStatement[976,985]
        argument: Literal[983,984] value=9 raw="9"
  body[9]: FunctionDeclaration[988,1053]
    id: Identifier[997,1001] name="keep"
    params[0]: Identifier[1002,1003] name="t"
    params[1]: Identifier[1005,1006] name="x"
    body: BlockStatement[1008,1053]
      body[0]: IfStatement[1011,1027]
        test: Identifier[1015,1016] name="t"
        consequent: ReturnStatement[1018,1027]
          argument: Identifier[1025,1026] name="x"
      body[1]: ExpressionStatement[1029,1040]
        expression: AssignmentExpression[1029,1039] operator="="
          left: Identifier[1029,1030] name="x"
          right: CallExpression[1033,1039]
            callee: Identifier[1033,1037] name="nine"
      body[2]: ReturnStatement[1042,1051]
        argument: Identifier[1049,1050] name="x"
  body[10]: ExpressionStatement[1054,1090]
    expression: CallExpression[1054,1089]
      callee: MemberExpression[1054,1065]
        object: Identifier[1054,1061] name="console"
        property: Identifier[1062,1065] name="log"
      arguments[0]: CallExpression[1066,1076]
        callee: Identifier[1066,1070] name="keep"
        arguments[0]: Literal[1071,1072] value=1 raw="1"
        arguments[1]: Literal[1074,1075] value=5 raw="5"
      arguments[1]: CallExpression[1078,1088]
        callee: Identifier[1078,1082] name="keep"
        arguments[0]: Literal[1083,1084] value=0 raw="0"
        arguments[1]: Literal[1086,1087] value=5 raw="5"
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
  return new x();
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
function unread(a,b){return a+b,a<b,a==b,1}function bigint(a){return a+1n,2}function wheel(e){var x=e.x,y=e.y;if(x==null||y==null)return 0;var delta=Math.abs(y===0?x:y),sign=y>0?-1:1;return 3*delta*sign}console.log(unread(1,2),bigint(1n)),console.log(wheel({x:1,y:0}),wheel({x:1,y:2}),wheel({y:1}));function make(t,f,a,b){return new(f(t?a:b))}class Made{constructor(){this.k=1}}function nine(){return 9}function keep(t,x){return t?x:nine()}console.log(make(1,()=>Made,1,2).k),console.log(keep(1,5),keep(0,5));
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
function unread(a,b){return a+b,a<b,a==b,1}function bigint(a){return a+1n,2}function wheel(e){var x=e.x,y=e.y;if(x==null||y==null)return 0;var delta=Math.abs(y===0?x:y),sign=y>0?-1:1;return 3*delta*sign}console.log(unread(1,2),bigint(1n)),console.log(wheel({x:1,y:0}),wheel({x:1,y:2}),wheel({y:1}));function make(t,f,a,b){return new(f(t?a:b))}class Made{constructor(){this.k=1}}function nine(){return 9}function keep(t,x){return t?x:nine()}console.log(make(1,()=>Made,1,2).k),console.log(keep(1,5),keep(0,5));
```

## prints {"mode":"minify","compress":{}}: code

```
function unread(e,n){return e+n,e<n,e==n,1}function bigint(e){return e+1n,2}function wheel(e){var n=e.x,t=e.y;if(n==null||t==null)return 0;var a=Math.abs(t===0?n:t),r=t>0?-1:1;return 3*a*r}console.log(unread(1,2),bigint(1n)),console.log(wheel({x:1,y:0}),wheel({x:1,y:2}),wheel({y:1}));function make(e,n,t,a){return new(n(e?t:a))}class Made{constructor(){this.k=1}}function nine(){return 9}function keep(e,n){return e?n:nine()}console.log(make(1,()=>Made,1,2).k),console.log(keep(1,5),keep(0,5));
```

## prints {"mode":"copy"}: code

```
// Arithmetic conversions follow `pure_conversions`; a BigInt mix may throw.
// Relations and loose equality retain possible operand conversion by default.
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
