## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] var[21,24] name[25,31] =[32,33] typeof[34,40] name[41,46] ;[46,47] name[49,54] =[55,56] num[57,59] ;[59,60] return[62,68] [[69,70] name[70,76] ,[76,77] name[78,83] ][83,84] .[84,85] name[85,89] ([89,90] )[90,91] ;[91,92] if[94,96] ([97,98] name[98,103] )[103,104] {[105,106] name[109,116] .[116,117] name[117,120] ([120,121] string[121,134|122,133]="unreachable" )[134,135] ;[135,136] var[139,142] name[143,148] ;[148,149] function[152,160] name[161,166] ([166,167] )[167,168] {[169,170] }[170,171] }[173,174] }[175,176] name[177,184] .[184,185] name[185,188] ([188,189] name[189,195] ([195,196] )[196,197] )[197,198] ;[198,199] function[201,209] name[210,216] ([216,217] )[217,218] {[219,220] string[222,234|223,233]="use strict" ;[234,235] name[237,242] =[243,244] num[245,247] ;[247,248] return[250,256] name[257,262] ;[262,263] if[265,267] ([268,269] name[269,274] )[274,275] {[276,277] name[280,287] .[287,288] name[288,291] ([291,292] string[292,305|293,304]="unreachable" )[305,306] ;[306,307] var[310,313] name[314,319] ;[319,320] function[323,331] name[332,337] ([337,338] )[338,339] {[340,341] }[341,342] }[344,345] }[346,347] name[348,355] .[355,356] name[356,359] ([359,360] name[360,366] ([366,367] )[367,368] )[368,369] ;[369,370] function[372,380] name[381,385] ([385,386] name[386,390] )[390,391] {[392,393] return[395,401] [[402,403] typeof[403,409] name[410,415] ,[415,416] typeof[417,423] name[424,430] ][430,431] .[431,432] name[432,436] ([436,437] )[437,438] ;[438,439] if[441,443] ([444,445] name[445,449] )[449,450] {[451,452] var[455,458] name[459,464] =[465,466] num[467,468] ;[468,469] }[471,472] else[473,477] {[478,479] var[482,485] name[486,492] =[493,494] num[495,496] ,[496,497] name[501,506] ;[506,507] }[509,510] }[511,512] name[513,520] .[520,521] name[521,524] ([524,525] name[525,529] ([529,530] true[530,534] )[534,535] )[535,536] ;[536,537] function[539,547] name[548,553] ([553,554] )[554,555] {[556,557] for[559,562] ([563,564] var[564,567] name[568,573] =[574,575] num[576,577] ;[577,578] name[579,584] </>/<=/>=[585,586] num[587,588] ;[588,589] name[590,595] ++/--[595,597] )[597,598] {[599,600] continue[603,611] ;[611,612] if[615,617] ([618,619] name[619,624] )[624,625] {[626,627] var[631,634] name[635,639] =[640,641] name[642,647] ;[647,648] }[651,652] }[654,655] return[657,663] [[664,665] name[665,670] ,[670,671] name[672,676] ][676,677] .[677,678] name[678,682] ([682,683] )[683,684] ;[684,685] }[686,687] name[688,695] .[695,696] name[696,699] ([699,700] name[700,705] ([705,706] )[706,707] )[707,708] ;[708,709] function[711,719] name[720,726] ([726,727] name[727,732] )[732,733] {[734,735] try[737,740] {[741,742] throw[745,750] num[751,752] ;[752,753] }[755,756] catch[757,762] ([763,764] name[764,769] )[769,770] {[771,772] return[775,781] name[782,787] ;[787,788] if[791,793] ([794,795] name[795,800] )[800,801] {[802,803] var[807,810] name[811,816] =[817,818] num[819,820] ;[820,821] }[824,825] }[827,828] }[829,830] name[831,838] .[838,839] name[839,842] ([842,843] name[843,849] ([849,850] num[850,851] )[851,852] )[852,853] ;[853,854] end=855
```

## parses: tree

```
Program[0,855] sourceType="module"
  body[0]: FunctionDeclaration[0,176]
    id: Identifier[9,15] name="sloppy"
    body: BlockStatement[18,176]
      body[0]: VariableDeclaration[21,47] kind="var"
        declarations: VariableDeclarator[25,46]
          id: Identifier[25,31] name="before"
          init: UnaryExpression[34,46] prefix operator="typeof"
            argument: Identifier[41,46] name="named"
      body[1]: ExpressionStatement[49,60]
        expression: AssignmentExpression[49,59] operator="="
          left: Identifier[49,54] name="value"
          right: Literal[57,59] value=10 raw="10"
      body[2]: ReturnStatement[62,92]
        argument: CallExpression[69,91]
          callee: MemberExpression[69,89]
            object: ArrayExpression[69,84]
              elements[0]: Identifier[70,76] name="before"
              elements[1]: Identifier[78,83] name="value"
            property: Identifier[85,89] name="join"
      body[3]: IfStatement[94,174]
        test: Identifier[98,103] name="value"
        consequent: BlockStatement[105,174]
          body[0]: ExpressionStatement[109,136]
            expression: CallExpression[109,135]
              callee: MemberExpression[109,120]
                object: Identifier[109,116] name="console"
                property: Identifier[117,120] name="log"
              arguments: Literal[121,134] value="unreachable" raw="\"unreachable\""
          body[1]: VariableDeclaration[139,149] kind="var"
            declarations: VariableDeclarator[143,148]
              id: Identifier[143,148] name="value"
          body[2]: FunctionDeclaration[152,171]
            id: Identifier[161,166] name="named"
            body: BlockStatement[169,171]
  body[1]: ExpressionStatement[177,199]
    expression: CallExpression[177,198]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments: CallExpression[189,197]
        callee: Identifier[189,195] name="sloppy"
  body[2]: FunctionDeclaration[201,347]
    id: Identifier[210,216] name="strict"
    body: BlockStatement[219,347]
      body[0]: ExpressionStatement[222,235] directive="use strict"
        expression: Literal[222,234] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[237,248]
        expression: AssignmentExpression[237,247] operator="="
          left: Identifier[237,242] name="value"
          right: Literal[245,247] value=10 raw="10"
      body[2]: ReturnStatement[250,263]
        argument: Identifier[257,262] name="value"
      body[3]: IfStatement[265,345]
        test: Identifier[269,274] name="value"
        consequent: BlockStatement[276,345]
          body[0]: ExpressionStatement[280,307]
            expression: CallExpression[280,306]
              callee: MemberExpression[280,291]
                object: Identifier[280,287] name="console"
                property: Identifier[288,291] name="log"
              arguments: Literal[292,305] value="unreachable" raw="\"unreachable\""
          body[1]: VariableDeclaration[310,320] kind="var"
            declarations: VariableDeclarator[314,319]
              id: Identifier[314,319] name="value"
          body[2]: FunctionDeclaration[323,342]
            id: Identifier[332,337] name="named"
            body: BlockStatement[340,342]
  body[3]: ExpressionStatement[348,370]
    expression: CallExpression[348,369]
      callee: MemberExpression[348,359]
        object: Identifier[348,355] name="console"
        property: Identifier[356,359] name="log"
      arguments: CallExpression[360,368]
        callee: Identifier[360,366] name="strict"
  body[4]: FunctionDeclaration[372,512]
    id: Identifier[381,385] name="both"
    params: Identifier[386,390] name="flag"
    body: BlockStatement[392,512]
      body[0]: ReturnStatement[395,439]
        argument: CallExpression[402,438]
          callee: MemberExpression[402,436]
            object: ArrayExpression[402,431]
              elements[0]: UnaryExpression[403,415] prefix operator="typeof"
                argument: Identifier[410,415] name="first"
              elements[1]: UnaryExpression[417,430] prefix operator="typeof"
                argument: Identifier[424,430] name="second"
            property: Identifier[432,436] name="join"
      body[1]: IfStatement[441,510]
        test: Identifier[445,449] name="flag"
        consequent: BlockStatement[451,472]
          body: VariableDeclaration[455,469] kind="var"
            declarations: VariableDeclarator[459,468]
              id: Identifier[459,464] name="first"
              init: Literal[467,468] value=1 raw="1"
        alternate: BlockStatement[478,510]
          body: VariableDeclaration[482,507] kind="var"
            declarations[0]: VariableDeclarator[486,496]
              id: Identifier[486,492] name="second"
              init: Literal[495,496] value=2 raw="2"
            declarations[1]: VariableDeclarator[501,506]
              id: Identifier[501,506] name="first"
  body[5]: ExpressionStatement[513,537]
    expression: CallExpression[513,536]
      callee: MemberExpression[513,524]
        object: Identifier[513,520] name="console"
        property: Identifier[521,524] name="log"
      arguments: CallExpression[525,535]
        callee: Identifier[525,529] name="both"
        arguments: Literal[530,534] value=true raw="true"
  body[6]: FunctionDeclaration[539,687]
    id: Identifier[548,553] name="loops"
    body: BlockStatement[556,687]
      body[0]: ForStatement[559,655]
        init: VariableDeclaration[564,577] kind="var"
          declarations: VariableDeclarator[568,577]
            id: Identifier[568,573] name="index"
            init: Literal[576,577] value=0 raw="0"
        test: BinaryExpression[579,588] operator="<"
          left: Identifier[579,584] name="index"
          right: Literal[587,588] value=2 raw="2"
        update: UpdateExpression[590,597] operator="++"
          argument: Identifier[590,595] name="index"
        body: BlockStatement[599,655]
          body[0]: ContinueStatement[603,612]
          body[1]: IfStatement[615,652]
            test: Identifier[619,624] name="index"
            consequent: BlockStatement[626,652]
              body: VariableDeclaration[631,648] kind="var"
                declarations: VariableDeclarator[635,647]
                  id: Identifier[635,639] name="last"
                  init: Identifier[642,647] name="index"
      body[1]: ReturnStatement[657,685]
        argument: CallExpression[664,684]
          callee: MemberExpression[664,682]
            object: ArrayExpression[664,677]
              elements[0]: Identifier[665,670] name="index"
              elements[1]: Identifier[672,676] name="last"
            property: Identifier[678,682] name="join"
  body[7]: ExpressionStatement[688,709]
    expression: CallExpression[688,708]
      callee: MemberExpression[688,699]
        object: Identifier[688,695] name="console"
        property: Identifier[696,699] name="log"
      arguments: CallExpression[700,707]
        callee: Identifier[700,705] name="loops"
  body[8]: FunctionDeclaration[711,830]
    id: Identifier[720,726] name="caught"
    params: Identifier[727,732] name="error"
    body: BlockStatement[734,830]
      body: TryStatement[737,828]
        block: BlockStatement[741,756]
          body: ThrowStatement[745,753]
            argument: Literal[751,752] value=1 raw="1"
        handler: CatchClause[757,828]
          param: Identifier[764,769] name="error"
          body: BlockStatement[771,828]
            body[0]: ReturnStatement[775,788]
              argument: Identifier[782,787] name="error"
            body[1]: IfStatement[791,825]
              test: Identifier[795,800] name="error"
              consequent: BlockStatement[802,825]
                body: VariableDeclaration[807,821] kind="var"
                  declarations: VariableDeclarator[811,820]
                    id: Identifier[811,816] name="error"
                    init: Literal[819,820] value=2 raw="2"
  body[9]: ExpressionStatement[831,854]
    expression: CallExpression[831,853]
      callee: MemberExpression[831,842]
        object: Identifier[831,838] name="console"
        property: Identifier[839,842] name="log"
      arguments: CallExpression[843,852]
        callee: Identifier[843,849] name="caught"
        arguments: Literal[850,851] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function sloppy() {
  var before = typeof named;
  value = 10;
  return [before, value].join();
  if (value) {
    console.log("unreachable");
    var value;
    function named() {}
  }
}
console.log(sloppy());

function strict() {
  "use strict";
  value = 10;
  return value;
  if (value) {
    console.log("unreachable");
    var value;
    function named() {}
  }
}
console.log(strict());

function both(flag) {
  return [typeof first, typeof second].join();
  if (flag) {
    var first = 1;
  } else {
    var second = 2, first;
  }
}
console.log(both(true));

function loops() {
  for (var index = 0; index < 2; index++) {
    continue;
    if (index) {
      var last = index;
    }
  }
  return [index, last].join();
}
console.log(loops());

function caught(error) {
  try {
    throw 1;
  } catch (error) {
    return error;
    if (error) {
      var error = 2;
    }
  }
}
console.log(caught(5));
```

## prints {"mode":"minify"}: code

```
function sloppy(){var before=typeof named;value=10;return[before,value].join();if(value){console.log("unreachable");var value;function named(){}}}console.log(sloppy());function strict(){"use strict";value=10;return value;if(value){console.log("unreachable");var value;function named(){}}}console.log(strict());function both(flag){return[typeof first,typeof second].join();if(flag){var first=1}else{var second=2,first}}console.log(both(true));function loops(){for(var index=0;index<2;index++){continue;if(index){var last=index}}return[index,last].join()}console.log(loops());function caught(error){try{throw 1}catch(error){return error;if(error){var error=2}}}console.log(caught(5));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){return[typeof named,value=10].join();var value,named}()),console.log(function(){"use strict";return value=10;var value}()),console.log(function(){return"undefined,undefined";var first,second}()),console.log(function(){for(var index=0;index<2;index++)var last;return[index,last].join()}()),console.log(function(error){try{throw 1}catch(error){return error;var error}}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function sloppy(){return[typeof named,value=10].join();var value,named}console.log(sloppy());function strict(){"use strict";return value=10;var value}console.log(strict());function both(flag){return"undefined,undefined";var first,second}console.log(both());function loops(){for(var index=0;index<2;index++)var last;return[index,last].join()}console.log(loops());function caught(error){try{throw 1}catch(error){return error;var error}}console.log(caught());
```

## prints {"mode":"copy"}: code

```
function sloppy() {
	var before = typeof named;
	value = 10;
	return [before, value].join();
	if (value) {
		console.log("unreachable");
		var value;
		function named() {}
	}
}
console.log(sloppy());

function strict() {
	"use strict";
	value = 10;
	return value;
	if (value) {
		console.log("unreachable");
		var value;
		function named() {}
	}
}
console.log(strict());

function both(flag) {
	return [typeof first, typeof second].join();
	if (flag) {
		var first = 1;
	} else {
		var second = 2,
			first;
	}
}
console.log(both(true));

function loops() {
	for (var index = 0; index < 2; index++) {
		continue;
		if (index) {
			var last = index;
		}
	}
	return [index, last].join();
}
console.log(loops());

function caught(error) {
	try {
		throw 1;
	} catch (error) {
		return error;
		if (error) {
			var error = 2;
		}
	}
}
console.log(caught(5));

```
