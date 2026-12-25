## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] try[21,24] {[25,26] name[29,36] .[36,37] name[37,40] ([40,41] name[41,45] ([45,46] )[46,47] )[47,48] ;[48,49] }[51,52] catch[53,58] ([59,60] name[60,61] )[61,62] {[63,64] name[67,74] .[74,75] name[75,78] ([78,79] name[79,80] .[80,81] name[81,85] )[85,86] ;[86,87] }[89,90] name[92,95] name[96,97] =[98,99] string[100,115|101,114]="acyclic label" ;[115,116] function[118,126] name[127,131] ([131,132] )[132,133] {[134,135] return[138,144] name[145,149] ([149,150] name[150,151] )[151,152] ;[152,153] }[155,156] function[158,166] name[167,171] ([171,172] name[172,173] )[173,174] {[175,176] return[179,185] string[186,189|187,188]="[" +/-[190,191] name[192,193] +/-[194,195] string[196,199|197,198]="]" ;[199,200] }[202,203] return[205,211] name[212,216] ([216,217] )[217,218] ;[218,219] }[220,221] function[222,230] name[231,239] ([239,240] )[240,241] {[242,243] var[245,248] name[249,250] ;[250,251] try[253,256] {[257,258] name[261,262] =[263,264] name[265,269] ([269,270] )[270,271] ;[271,272] }[274,275] catch[276,281] ([282,283] name[283,284] )[284,285] {[286,287] name[290,291] =[292,293] name[294,295] .[295,296] name[296,300] ;[300,301] }[303,304] name[306,309] name[310,311] =[312,313] string[314,329|315,328]="acyclic label" ;[329,330] function[332,340] name[341,345] ([345,346] )[346,347] {[348,349] return[352,358] name[359,363] ([363,364] name[364,365] )[365,366] ;[366,367] }[369,370] function[372,380] name[381,385] ([385,386] name[386,387] )[387,388] {[389,390] return[393,399] string[400,403|401,402]="[" +/-[404,405] name[406,407] +/-[408,409] string[410,413|411,412]="]" ;[413,414] }[416,417] return[419,425] [[426,427] name[427,428] ,[428,429] name[430,431] ][431,432] ;[432,433] }[434,435] function[436,444] name[445,451] ([451,452] name[452,453] )[453,454] {[455,456] name[458,459] ([459,460] name[460,464] )[464,465] ;[465,466] const[468,473] name[474,475] =[476,477] string[478,493|479,492]="acyclic label" ;[493,494] function[496,504] name[505,509] ([509,510] )[510,511] {[512,513] return[516,522] name[523,527] ([527,528] name[528,529] +/-[530,531] string[532,535|533,534]="!" )[535,536] ;[536,537] }[539,540] function[542,550] name[551,555] ([555,556] name[556,557] )[557,558] {[559,560] return[563,569] string[570,573|571,572]="[" +/-[574,575] name[576,577] +/-[578,579] string[580,583|581,582]="]" ;[583,584] }[586,587] return[589,595] name[596,597] ;[597,598] }[599,600] function[601,609] name[610,615] ([615,616] )[616,617] {[618,619] name[621,624] name[625,626] =[627,628] string[629,644|630,643]="acyclic label" ;[644,645] function[647,655] name[656,660] ([660,661] )[661,662] {[663,664] return[667,673] name[674,678] ([678,679] name[679,680] )[680,681] ;[681,682] }[684,685] function[687,695] name[696,700] ([700,701] name[701,702] )[702,703] {[704,705] return[708,714] string[715,718|716,717]="[" +/-[719,720] name[721,722] +/-[723,724] string[725,728|726,727]="]" ;[728,729] }[731,732] return[734,740] name[741,745] ([745,746] )[746,747] ;[747,748] }[749,750] name[751,758] .[758,759] name[759,762] ([762,763] name[763,769] ([769,770] )[770,771] )[771,772] ;[772,773] name[774,781] .[781,782] name[782,785] ([785,786] name[786,794] ([794,795] )[795,796] )[796,797] ;[797,798] name[799,806] .[806,807] name[807,810] ([810,811] name[813,819] ([819,820] function[820,828] ([829,830] name[830,831] )[831,832] {[833,834] try[837,840] {[841,842] name[846,853] .[853,854] name[854,857] ([857,858] name[858,859] ([859,860] )[860,861] )[861,862] ;[862,863] }[866,867] catch[868,873] ([874,875] name[875,876] )[876,877] {[878,879] name[883,890] .[890,891] name[891,894] ([894,895] name[895,896] .[896,897] name[897,901] )[901,902] ;[902,903] }[906,907] }[909,910] )[910,911] )[912,913] ;[913,914] name[915,922] .[922,923] name[923,926] ([926,927] name[927,932] ([932,933] )[933,934] )[934,935] ;[935,936] end=937
```

## parses: tree

```
Program[0,937] sourceType="module"
  body[0]: FunctionDeclaration[0,221]
    id: Identifier[9,15] name="logged"
    body: BlockStatement[18,221]
      body[0]: TryStatement[21,90]
        block: BlockStatement[25,52]
          body: ExpressionStatement[29,49]
            expression: CallExpression[29,48]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments: CallExpression[41,47]
                callee: Identifier[41,45] name="read"
        handler: CatchClause[53,90]
          param: Identifier[60,61] name="e"
          body: BlockStatement[63,90]
            body: ExpressionStatement[67,87]
              expression: CallExpression[67,86]
                callee: MemberExpression[67,78]
                  object: Identifier[67,74] name="console"
                  property: Identifier[75,78] name="log"
                arguments: MemberExpression[79,85]
                  object: Identifier[79,80] name="e"
                  property: Identifier[81,85] name="name"
      body[1]: VariableDeclaration[92,116] kind="let"
        declarations: VariableDeclarator[96,115]
          id: Identifier[96,97] name="s"
          init: Literal[100,115] value="acyclic label" raw="\"acyclic label\""
      body[2]: FunctionDeclaration[118,156]
        id: Identifier[127,131] name="read"
        body: BlockStatement[134,156]
          body: ReturnStatement[138,153]
            argument: CallExpression[145,152]
              callee: Identifier[145,149] name="wrap"
              arguments: Identifier[150,151] name="s"
      body[3]: FunctionDeclaration[158,203]
        id: Identifier[167,171] name="wrap"
        params: Identifier[172,173] name="v"
        body: BlockStatement[175,203]
          body: ReturnStatement[179,200]
            argument: BinaryExpression[186,199] operator="+"
              left: BinaryExpression[186,193] operator="+"
                left: Literal[186,189] value="[" raw="\"[\""
                right: Identifier[192,193] name="v"
              right: Literal[196,199] value="]" raw="\"]\""
      body[4]: ReturnStatement[205,219]
        argument: CallExpression[212,218]
          callee: Identifier[212,216] name="read"
  body[1]: FunctionDeclaration[222,435]
    id: Identifier[231,239] name="assigned"
    body: BlockStatement[242,435]
      body[0]: VariableDeclaration[245,251] kind="var"
        declarations: VariableDeclarator[249,250]
          id: Identifier[249,250] name="r"
      body[1]: TryStatement[253,304]
        block: BlockStatement[257,275]
          body: ExpressionStatement[261,272]
            expression: AssignmentExpression[261,271] operator="="
              left: Identifier[261,262] name="r"
              right: CallExpression[265,271]
                callee: Identifier[265,269] name="read"
        handler: CatchClause[276,304]
          param: Identifier[283,284] name="e"
          body: BlockStatement[286,304]
            body: ExpressionStatement[290,301]
              expression: AssignmentExpression[290,300] operator="="
                left: Identifier[290,291] name="r"
                right: MemberExpression[294,300]
                  object: Identifier[294,295] name="e"
                  property: Identifier[296,300] name="name"
      body[2]: VariableDeclaration[306,330] kind="let"
        declarations: VariableDeclarator[310,329]
          id: Identifier[310,311] name="s"
          init: Literal[314,329] value="acyclic label" raw="\"acyclic label\""
      body[3]: FunctionDeclaration[332,370]
        id: Identifier[341,345] name="read"
        body: BlockStatement[348,370]
          body: ReturnStatement[352,367]
            argument: CallExpression[359,366]
              callee: Identifier[359,363] name="wrap"
              arguments: Identifier[364,365] name="s"
      body[4]: FunctionDeclaration[372,417]
        id: Identifier[381,385] name="wrap"
        params: Identifier[386,387] name="v"
        body: BlockStatement[389,417]
          body: ReturnStatement[393,414]
            argument: BinaryExpression[400,413] operator="+"
              left: BinaryExpression[400,407] operator="+"
                left: Literal[400,403] value="[" raw="\"[\""
                right: Identifier[406,407] name="v"
              right: Literal[410,413] value="]" raw="\"]\""
      body[5]: ReturnStatement[419,433]
        argument: ArrayExpression[426,432]
          elements[0]: Identifier[427,428] name="r"
          elements[1]: Identifier[430,431] name="s"
  body[2]: FunctionDeclaration[436,600]
    id: Identifier[445,451] name="handed"
    params: Identifier[452,453] name="t"
    body: BlockStatement[455,600]
      body[0]: ExpressionStatement[458,466]
        expression: CallExpression[458,465]
          callee: Identifier[458,459] name="t"
          arguments: Identifier[460,464] name="read"
      body[1]: VariableDeclaration[468,494] kind="const"
        declarations: VariableDeclarator[474,493]
          id: Identifier[474,475] name="s"
          init: Literal[478,493] value="acyclic label" raw="\"acyclic label\""
      body[2]: FunctionDeclaration[496,540]
        id: Identifier[505,509] name="read"
        body: BlockStatement[512,540]
          body: ReturnStatement[516,537]
            argument: CallExpression[523,536]
              callee: Identifier[523,527] name="wrap"
              arguments: BinaryExpression[528,535] operator="+"
                left: Identifier[528,529] name="s"
                right: Literal[532,535] value="!" raw="\"!\""
      body[3]: FunctionDeclaration[542,587]
        id: Identifier[551,555] name="wrap"
        params: Identifier[556,557] name="v"
        body: BlockStatement[559,587]
          body: ReturnStatement[563,584]
            argument: BinaryExpression[570,583] operator="+"
              left: BinaryExpression[570,577] operator="+"
                left: Literal[570,573] value="[" raw="\"[\""
                right: Identifier[576,577] name="v"
              right: Literal[580,583] value="]" raw="\"]\""
      body[4]: ReturnStatement[589,598]
        argument: Identifier[596,597] name="s"
  body[3]: FunctionDeclaration[601,750]
    id: Identifier[610,615] name="after"
    body: BlockStatement[618,750]
      body[0]: VariableDeclaration[621,645] kind="let"
        declarations: VariableDeclarator[625,644]
          id: Identifier[625,626] name="s"
          init: Literal[629,644] value="acyclic label" raw="\"acyclic label\""
      body[1]: FunctionDeclaration[647,685]
        id: Identifier[656,660] name="read"
        body: BlockStatement[663,685]
          body: ReturnStatement[667,682]
            argument: CallExpression[674,681]
              callee: Identifier[674,678] name="wrap"
              arguments: Identifier[679,680] name="s"
      body[2]: FunctionDeclaration[687,732]
        id: Identifier[696,700] name="wrap"
        params: Identifier[701,702] name="v"
        body: BlockStatement[704,732]
          body: ReturnStatement[708,729]
            argument: BinaryExpression[715,728] operator="+"
              left: BinaryExpression[715,722] operator="+"
                left: Literal[715,718] value="[" raw="\"[\""
                right: Identifier[721,722] name="v"
              right: Literal[725,728] value="]" raw="\"]\""
      body[3]: ReturnStatement[734,748]
        argument: CallExpression[741,747]
          callee: Identifier[741,745] name="read"
  body[4]: ExpressionStatement[751,773]
    expression: CallExpression[751,772]
      callee: MemberExpression[751,762]
        object: Identifier[751,758] name="console"
        property: Identifier[759,762] name="log"
      arguments: CallExpression[763,771]
        callee: Identifier[763,769] name="logged"
  body[5]: ExpressionStatement[774,798]
    expression: CallExpression[774,797]
      callee: MemberExpression[774,785]
        object: Identifier[774,781] name="console"
        property: Identifier[782,785] name="log"
      arguments: CallExpression[786,796]
        callee: Identifier[786,794] name="assigned"
  body[6]: ExpressionStatement[799,914]
    expression: CallExpression[799,913]
      callee: MemberExpression[799,810]
        object: Identifier[799,806] name="console"
        property: Identifier[807,810] name="log"
      arguments: CallExpression[813,911]
        callee: Identifier[813,819] name="handed"
        arguments: FunctionExpression[820,910]
          params: Identifier[830,831] name="f"
          body: BlockStatement[833,910]
            body: TryStatement[837,907]
              block: BlockStatement[841,867]
                body: ExpressionStatement[846,863]
                  expression: CallExpression[846,862]
                    callee: MemberExpression[846,857]
                      object: Identifier[846,853] name="console"
                      property: Identifier[854,857] name="log"
                    arguments: CallExpression[858,861]
                      callee: Identifier[858,859] name="f"
              handler: CatchClause[868,907]
                param: Identifier[875,876] name="e"
                body: BlockStatement[878,907]
                  body: ExpressionStatement[883,903]
                    expression: CallExpression[883,902]
                      callee: MemberExpression[883,894]
                        object: Identifier[883,890] name="console"
                        property: Identifier[891,894] name="log"
                      arguments: MemberExpression[895,901]
                        object: Identifier[895,896] name="e"
                        property: Identifier[897,901] name="name"
  body[7]: ExpressionStatement[915,936]
    expression: CallExpression[915,935]
      callee: MemberExpression[915,926]
        object: Identifier[915,922] name="console"
        property: Identifier[923,926] name="log"
      arguments: CallExpression[927,934]
        callee: Identifier[927,932] name="after"
```

## prints {"mode":"beautify"}: code

```
function logged() {
  try {
    console.log(read());
  } catch (e) {
    console.log(e.name);
  }
  let s = "acyclic label";
  function read() {
    return wrap(s);
  }
  function wrap(v) {
    return "[" + v + "]";
  }
  return read();
}
function assigned() {
  var r;
  try {
    r = read();
  } catch (e) {
    r = e.name;
  }
  let s = "acyclic label";
  function read() {
    return wrap(s);
  }
  function wrap(v) {
    return "[" + v + "]";
  }
  return [r, s];
}
function handed(t) {
  t(read);
  const s = "acyclic label";
  function read() {
    return wrap(s + "!");
  }
  function wrap(v) {
    return "[" + v + "]";
  }
  return s;
}
function after() {
  let s = "acyclic label";
  function read() {
    return wrap(s);
  }
  function wrap(v) {
    return "[" + v + "]";
  }
  return read();
}
console.log(logged());
console.log(assigned());
console.log(
  handed(function (f) {
    try {
      console.log(f());
    } catch (e) {
      console.log(e.name);
    }
  })
);
console.log(after());
```

## prints {"mode":"minify"}: code

```
function logged(){try{console.log(read())}catch(e){console.log(e.name)}let s="acyclic label";function read(){return wrap(s)}function wrap(v){return"["+v+"]"}return read()}function assigned(){var r;try{r=read()}catch(e){r=e.name}let s="acyclic label";function read(){return wrap(s)}function wrap(v){return"["+v+"]"}return[r,s]}function handed(t){t(read);const s="acyclic label";function read(){return wrap(s+"!")}function wrap(v){return"["+v+"]"}return s}function after(){let s="acyclic label";function read(){return wrap(s)}function wrap(v){return"["+v+"]"}return read()}console.log(logged());console.log(assigned());console.log(handed(function(f){try{console.log(f())}catch(e){console.log(e.name)}}));console.log(after());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function logged(){try{console.log(read())}catch(e){console.log(e.name)}let s="acyclic label";function read(){return function(v){return"["+v+"]"}(s)}return read()}function assigned(){var r;try{r=function(v){return"["+v+"]"}(s)}catch(e){r=e.name}let s="acyclic label";return[r,s]}function handed(t){t(function(){return"["+(s+"!")+"]"});let s="acyclic label";return s}function after(){return"[acyclic label]"}console.log(logged()),console.log(assigned()),console.log(handed(function(f){try{console.log(f())}catch(e){console.log(e.name)}})),console.log(after());
```

## prints {"mode":"copy"}: code

```
function logged() {
	try {
		console.log(read());
	} catch (e) {
		console.log(e.name);
	}
	let s = "acyclic label";
	function read() {
		return wrap(s);
	}
	function wrap(v) {
		return "[" + v + "]";
	}
	return read();
}
function assigned() {
	var r;
	try {
		r = read();
	} catch (e) {
		r = e.name;
	}
	let s = "acyclic label";
	function read() {
		return wrap(s);
	}
	function wrap(v) {
		return "[" + v + "]";
	}
	return [r, s];
}
function handed(t) {
	t(read);
	const s = "acyclic label";
	function read() {
		return wrap(s + "!");
	}
	function wrap(v) {
		return "[" + v + "]";
	}
	return s;
}
function after() {
	let s = "acyclic label";
	function read() {
		return wrap(s);
	}
	function wrap(v) {
		return "[" + v + "]";
	}
	return read();
}
console.log(logged());
console.log(assigned());
console.log(
	handed(function (f) {
		try {
			console.log(f());
		} catch (e) {
			console.log(e.name);
		}
	})
);
console.log(after());

```
