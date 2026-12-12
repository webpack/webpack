## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] ,[14,15] name[16,17] )[17,18] {[19,20] var[22,25] name[26,30] =[31,32] [[33,34] ][34,35] ;[35,36] for[38,41] ([42,43] var[43,46] name[47,48] in[49,51] name[52,53] )[53,54] {[55,56] try[59,62] {[63,64] }[67,68] catch[69,74] ([75,76] name[76,77] )[77,78] {[79,80] var[84,87] name[88,89] =[90,91] num[92,93] ;[93,94] }[97,98] finally[99,106] {[107,108] name[112,116] .[116,117] name[117,121] ([121,122] name[122,123] )[123,124] ;[124,125] break[129,134] ;[134,135] }[138,139] }[141,142] if[144,146] ([147,148] name[148,149] )[149,150] {[151,152] try[155,158] {[159,160] }[163,164] catch[165,170] ([171,172] name[172,173] )[173,174] {[175,176] var[180,183] name[184,185] =[186,187] num[188,189] ;[189,190] }[193,194] finally[195,202] {[203,204] name[208,212] .[212,213] name[213,217] ([217,218] string[218,221|219,220]="x" )[221,222] ;[222,223] name[227,231] .[231,232] name[232,236] ([236,237] typeof[237,243] name[244,245] )[245,246] ;[246,247] }[250,251] }[253,254] else[255,259] name[260,264] .[264,265] name[265,269] ([269,270] string[270,274|271,273]="no" )[274,275] ;[275,276] if[278,280] ([281,282] name[282,283] )[283,284] {[285,286] try[289,292] {[293,294] }[297,298] catch[299,304] ([305,306] name[306,307] )[307,308] {[309,310] var[314,317] name[318,319] =[320,321] num[322,323] ;[323,324] }[327,328] finally[329,336] {[337,338] }[341,342] }[344,345] else[346,350] name[351,355] .[355,356] name[356,360] ([360,361] string[361,367|362,366]="none" )[367,368] ;[368,369] return[371,377] [[378,379] name[379,383] ,[383,384] name[385,386] ,[386,387] name[388,389] ][389,390] ;[390,391] }[392,393] name[394,401] .[401,402] name[402,405] ([405,406] name[406,409] ([409,410] {[410,411] name[412,413] :[413,414] num[415,416] ,[416,417] name[418,419] :[419,420] num[421,422] }[423,424] ,[424,425] true[426,430] )[430,431] ,[431,432] name[433,436] ([436,437] {[437,438] }[438,439] ,[439,440] false[441,446] )[446,447] )[447,448] ;[448,449] end=450
```

## parses: tree

```
Program[0,450] sourceType="module"
  body[0]: FunctionDeclaration[0,393]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,14] name="o"
    params[1]: Identifier[16,17] name="x"
    body: BlockStatement[19,393]
      body[0]: VariableDeclaration[22,36] kind="var"
        declarations: VariableDeclarator[26,35]
          id: Identifier[26,30] name="seen"
          init: ArrayExpression[33,35]
      body[1]: ForInStatement[38,142]
        left: VariableDeclaration[43,48] kind="var"
          declarations: VariableDeclarator[47,48]
            id: Identifier[47,48] name="k"
        right: Identifier[52,53] name="o"
        body: BlockStatement[55,142]
          body: TryStatement[59,139]
            block: BlockStatement[63,68]
            handler: CatchClause[69,98]
              param: Identifier[76,77] name="e"
              body: BlockStatement[79,98]
                body: VariableDeclaration[84,94] kind="var"
                  declarations: VariableDeclarator[88,93]
                    id: Identifier[88,89] name="a"
                    init: Literal[92,93] value=1 raw="1"
            finalizer: BlockStatement[107,139]
              body[0]: ExpressionStatement[112,125]
                expression: CallExpression[112,124]
                  callee: MemberExpression[112,121]
                    object: Identifier[112,116] name="seen"
                    property: Identifier[117,121] name="push"
                  arguments: Identifier[122,123] name="k"
              body[1]: BreakStatement[129,135]
      body[2]: IfStatement[144,276]
        test: Identifier[148,149] name="x"
        consequent: BlockStatement[151,254]
          body: TryStatement[155,251]
            block: BlockStatement[159,164]
            handler: CatchClause[165,194]
              param: Identifier[172,173] name="e"
              body: BlockStatement[175,194]
                body: VariableDeclaration[180,190] kind="var"
                  declarations: VariableDeclarator[184,189]
                    id: Identifier[184,185] name="b"
                    init: Literal[188,189] value=1 raw="1"
            finalizer: BlockStatement[203,251]
              body[0]: ExpressionStatement[208,223]
                expression: CallExpression[208,222]
                  callee: MemberExpression[208,217]
                    object: Identifier[208,212] name="seen"
                    property: Identifier[213,217] name="push"
                  arguments: Literal[218,221] value="x" raw="\"x\""
              body[1]: ExpressionStatement[227,247]
                expression: CallExpression[227,246]
                  callee: MemberExpression[227,236]
                    object: Identifier[227,231] name="seen"
                    property: Identifier[232,236] name="push"
                  arguments: UnaryExpression[237,245] prefix operator="typeof"
                    argument: Identifier[244,245] name="b"
        alternate: ExpressionStatement[260,276]
          expression: CallExpression[260,275]
            callee: MemberExpression[260,269]
              object: Identifier[260,264] name="seen"
              property: Identifier[265,269] name="push"
            arguments: Literal[270,274] value="no" raw="\"no\""
      body[3]: IfStatement[278,369]
        test: Identifier[282,283] name="x"
        consequent: BlockStatement[285,345]
          body: TryStatement[289,342]
            block: BlockStatement[293,298]
            handler: CatchClause[299,328]
              param: Identifier[306,307] name="e"
              body: BlockStatement[309,328]
                body: VariableDeclaration[314,324] kind="var"
                  declarations: VariableDeclarator[318,323]
                    id: Identifier[318,319] name="d"
                    init: Literal[322,323] value=1 raw="1"
            finalizer: BlockStatement[337,342]
        alternate: ExpressionStatement[351,369]
          expression: CallExpression[351,368]
            callee: MemberExpression[351,360]
              object: Identifier[351,355] name="seen"
              property: Identifier[356,360] name="push"
            arguments: Literal[361,367] value="none" raw="\"none\""
      body[4]: ReturnStatement[371,391]
        argument: ArrayExpression[378,390]
          elements[0]: Identifier[379,383] name="seen"
          elements[1]: Identifier[385,386] name="a"
          elements[2]: Identifier[388,389] name="d"
  body[1]: ExpressionStatement[394,449]
    expression: CallExpression[394,448]
      callee: MemberExpression[394,405]
        object: Identifier[394,401] name="console"
        property: Identifier[402,405] name="log"
      arguments[0]: CallExpression[406,431]
        callee: Identifier[406,409] name="run"
        arguments[0]: ObjectExpression[410,424]
          properties[0]: Property[412,416] kind="init"
            key: Identifier[412,413] name="p"
            value: Literal[415,416] value=1 raw="1"
          properties[1]: Property[418,422] kind="init"
            key: Identifier[418,419] name="q"
            value: Literal[421,422] value=2 raw="2"
        arguments[1]: Literal[426,430] value=true raw="true"
      arguments[1]: CallExpression[433,447]
        callee: Identifier[433,436] name="run"
        arguments[0]: ObjectExpression[437,439]
        arguments[1]: Literal[441,446] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function run(o, x) {
  var seen = [];
  for (var k in o) {
    try {} catch (e) {
      var a = 1;
    } finally {
      seen.push(k);
      break;
    }
  }
  if (x) {
    try {} catch (e) {
      var b = 1;
    } finally {
      seen.push("x");
      seen.push(typeof b);
    }
  } else seen.push("no");
  if (x) {
    try {} catch (e) {
      var d = 1;
    } finally {}
  } else seen.push("none");
  return [seen, a, d];
}
console.log(run({ p: 1, q: 2 }, true), run({}, false));
```

## prints {"mode":"minify"}: code

```
function run(o,x){var seen=[];for(var k in o){try{}catch(e){var a=1}finally{seen.push(k);break}}if(x){try{}catch(e){var b=1}finally{seen.push("x");seen.push(typeof b)}}else seen.push("no");if(x){try{}catch(e){var d=1}finally{}}else seen.push("none");return[seen,a,d]}console.log(run({p:1,q:2},true),run({},false));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(o,x){var seen=[];for(var k in o){var a;seen.push(k);break}if(x){var b;seen.push("x"),seen.push(typeof b)}else seen.push("no");if(x)var d;else seen.push("none");return[seen,a,d]}console.log(run({p:1,q:2},!0),run({},!1));
```

## prints {"mode":"copy"}: code

```
function run(o, x) {
	var seen = [];
	for (var k in o) {
		try {
		} catch (e) {
			var a = 1;
		} finally {
			seen.push(k);
			break;
		}
	}
	if (x) {
		try {
		} catch (e) {
			var b = 1;
		} finally {
			seen.push("x");
			seen.push(typeof b);
		}
	} else seen.push("no");
	if (x) {
		try {
		} catch (e) {
			var d = 1;
		} finally {
		}
	} else seen.push("none");
	return [seen, a, d];
}
console.log(run({ p: 1, q: 2 }, true), run({}, false));

```
