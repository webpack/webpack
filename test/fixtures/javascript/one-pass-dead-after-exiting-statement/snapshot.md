## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] [[8,9] ][9,10] ;[10,11] function[12,20] name[21,23] ([23,24] name[24,25] )[25,26] {[27,28] do[30,32] {[33,34] name[37,38] .[38,39] name[39,43] ([43,44] string[44,47|45,46]="a" )[47,48] ;[48,49] return[52,58] num[59,60] ;[60,61] }[63,64] while[65,70] ([71,72] num[72,73] )[73,74] ;[74,75] name[77,78] .[78,79] name[79,83] ([83,84] string[84,90|85,89]="dead" )[90,91] ;[91,92] return[94,100] num[101,102] ;[102,103] }[104,105] function[106,114] name[115,117] ([117,118] name[118,119] )[119,120] {[121,122] do[124,126] {[127,128] if[131,133] ([134,135] name[135,136] )[136,137] continue[138,146] ;[146,147] return[150,156] num[157,158] ;[158,159] }[161,162] while[163,168] ([169,170] num[170,171] )[171,172] ;[172,173] return[175,181] num[182,183] ;[183,184] }[185,186] function[187,195] name[196,198] ([198,199] name[199,200] )[200,201] {[202,203] name[205,206] :[206,207] {[208,209] if[212,214] ([215,216] name[216,217] )[217,218] break[219,224] name[225,226] ;[226,227] return[230,236] num[237,238] ;[238,239] }[241,242] return[244,250] num[251,252] ;[252,253] }[254,255] function[256,264] name[265,267] ([267,268] name[268,269] )[269,270] {[271,272] name[274,275] :[275,276] {[277,278] return[281,287] num[288,289] ;[289,290] }[292,293] return[295,301] num[302,303] ;[303,304] }[305,306] function[307,315] name[316,318] ([318,319] name[319,320] )[320,321] {[322,323] switch[325,331] ([332,333] name[333,334] )[334,335] {[336,337] case[340,344] num[345,346] :[346,347] name[351,352] .[352,353] name[353,357] ([357,358] string[358,363|359,362]="one" )[363,364] ;[364,365] default[368,375] :[375,376] return[380,386] num[387,388] ;[388,389] }[391,392] return[394,400] num[401,402] ;[402,403] }[404,405] function[406,414] name[415,417] ([417,418] name[418,419] )[419,420] {[421,422] switch[424,430] ([431,432] name[432,433] )[433,434] {[435,436] case[439,443] num[444,445] :[445,446] break[450,455] ;[455,456] default[459,466] :[466,467] return[471,477] num[478,479] ;[479,480] }[482,483] return[485,491] num[492,493] ;[493,494] }[495,496] function[497,505] name[506,508] ([508,509] name[509,510] )[510,511] {[512,513] switch[515,521] ([522,523] name[523,524] )[524,525] {[526,527] default[530,537] :[537,538] return[542,548] num[549,550] ;[550,551] case[554,558] num[559,560] :[560,561] }[563,564] return[566,572] num[573,574] ;[574,575] }[576,577] function[578,586] name[587,589] ([589,590] )[590,591] {[592,593] do[595,597] {[598,599] return[602,608] typeof[609,615] name[616,623] ;[623,624] }[626,627] while[628,633] ([634,635] num[635,636] )[636,637] ;[637,638] var[640,643] name[644,651] =[652,653] num[654,655] ;[655,656] }[657,658] name[659,666] .[666,667] name[667,670] ([670,671] name[671,673] ([673,674] )[674,675] ,[675,676] name[677,679] ([679,680] num[680,681] )[681,682] ,[682,683] name[684,686] ([686,687] num[687,688] )[688,689] ,[689,690] name[691,693] ([693,694] num[694,695] )[695,696] ,[696,697] name[698,700] ([700,701] num[701,702] )[702,703] ,[703,704] name[705,707] ([707,708] )[708,709] ,[709,710] name[711,713] ([713,714] num[714,715] )[715,716] ,[716,717] name[718,720] ([720,721] num[721,722] )[722,723] ,[723,724] name[725,727] ([727,728] num[728,729] )[729,730] ,[730,731] name[732,734] ([734,735] num[735,736] )[736,737] )[737,738] ;[738,739] name[740,747] .[747,748] name[748,751] ([751,752] name[752,754] ([754,755] num[755,756] )[756,757] ,[757,758] name[759,761] ([761,762] num[762,763] )[763,764] ,[764,765] name[766,768] ([768,769] )[769,770] ,[770,771] name[772,773] .[773,774] name[774,778] ([778,779] )[779,780] )[780,781] ;[781,782] end=783
```

## parses: tree

```
Program[0,783] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="e"
      init: ArrayExpression[8,10]
  body[1]: FunctionDeclaration[12,105]
    id: Identifier[21,23] name="f1"
    params: Identifier[24,25] name="x"
    body: BlockStatement[27,105]
      body[0]: DoWhileStatement[30,75]
        body: BlockStatement[33,64]
          body[0]: ExpressionStatement[37,49]
            expression: CallExpression[37,48]
              callee: MemberExpression[37,43]
                object: Identifier[37,38] name="e"
                property: Identifier[39,43] name="push"
              arguments: Literal[44,47] value="a" raw="\"a\""
          body[1]: ReturnStatement[52,61]
            argument: Literal[59,60] value=1 raw="1"
        test: Literal[72,73] value=0 raw="0"
      body[1]: ExpressionStatement[77,92]
        expression: CallExpression[77,91]
          callee: MemberExpression[77,83]
            object: Identifier[77,78] name="e"
            property: Identifier[79,83] name="push"
          arguments: Literal[84,90] value="dead" raw="\"dead\""
      body[2]: ReturnStatement[94,103]
        argument: Literal[101,102] value=2 raw="2"
  body[2]: FunctionDeclaration[106,186]
    id: Identifier[115,117] name="f2"
    params: Identifier[118,119] name="x"
    body: BlockStatement[121,186]
      body[0]: DoWhileStatement[124,173]
        body: BlockStatement[127,162]
          body[0]: IfStatement[131,147]
            test: Identifier[135,136] name="x"
            consequent: ContinueStatement[138,147]
          body[1]: ReturnStatement[150,159]
            argument: Literal[157,158] value=1 raw="1"
        test: Literal[170,171] value=0 raw="0"
      body[1]: ReturnStatement[175,184]
        argument: Literal[182,183] value=2 raw="2"
  body[3]: FunctionDeclaration[187,255]
    id: Identifier[196,198] name="f3"
    params: Identifier[199,200] name="x"
    body: BlockStatement[202,255]
      body[0]: LabeledStatement[205,242]
        label: Identifier[205,206] name="l"
        body: BlockStatement[208,242]
          body[0]: IfStatement[212,227]
            test: Identifier[216,217] name="x"
            consequent: BreakStatement[219,227]
              label: Identifier[225,226] name="l"
          body[1]: ReturnStatement[230,239]
            argument: Literal[237,238] value=1 raw="1"
      body[1]: ReturnStatement[244,253]
        argument: Literal[251,252] value=2 raw="2"
  body[4]: FunctionDeclaration[256,306]
    id: Identifier[265,267] name="f4"
    params: Identifier[268,269] name="x"
    body: BlockStatement[271,306]
      body[0]: LabeledStatement[274,293]
        label: Identifier[274,275] name="l"
        body: BlockStatement[277,293]
          body: ReturnStatement[281,290]
            argument: Literal[288,289] value=1 raw="1"
      body[1]: ReturnStatement[295,304]
        argument: Literal[302,303] value=2 raw="2"
  body[5]: FunctionDeclaration[307,405]
    id: Identifier[316,318] name="f5"
    params: Identifier[319,320] name="x"
    body: BlockStatement[322,405]
      body[0]: SwitchStatement[325,392]
        discriminant: Identifier[333,334] name="x"
        cases[0]: SwitchCase[340,365]
          test: Literal[345,346] value=1 raw="1"
          consequent: ExpressionStatement[351,365]
            expression: CallExpression[351,364]
              callee: MemberExpression[351,357]
                object: Identifier[351,352] name="e"
                property: Identifier[353,357] name="push"
              arguments: Literal[358,363] value="one" raw="\"one\""
        cases[1]: SwitchCase[368,389]
          consequent: ReturnStatement[380,389]
            argument: Literal[387,388] value=3 raw="3"
      body[1]: ReturnStatement[394,403]
        argument: Literal[401,402] value=4 raw="4"
  body[6]: FunctionDeclaration[406,496]
    id: Identifier[415,417] name="f6"
    params: Identifier[418,419] name="x"
    body: BlockStatement[421,496]
      body[0]: SwitchStatement[424,483]
        discriminant: Identifier[432,433] name="x"
        cases[0]: SwitchCase[439,456]
          test: Literal[444,445] value=1 raw="1"
          consequent: BreakStatement[450,456]
        cases[1]: SwitchCase[459,480]
          consequent: ReturnStatement[471,480]
            argument: Literal[478,479] value=3 raw="3"
      body[1]: ReturnStatement[485,494]
        argument: Literal[492,493] value=4 raw="4"
  body[7]: FunctionDeclaration[497,577]
    id: Identifier[506,508] name="f7"
    params: Identifier[509,510] name="x"
    body: BlockStatement[512,577]
      body[0]: SwitchStatement[515,564]
        discriminant: Identifier[523,524] name="x"
        cases[0]: SwitchCase[530,551]
          consequent: ReturnStatement[542,551]
            argument: Literal[549,550] value=3 raw="3"
        cases[1]: SwitchCase[554,561]
          test: Literal[559,560] value=2 raw="2"
      body[1]: ReturnStatement[566,575]
        argument: Literal[573,574] value=4 raw="4"
  body[8]: FunctionDeclaration[578,658]
    id: Identifier[587,589] name="f8"
    body: BlockStatement[592,658]
      body[0]: DoWhileStatement[595,638]
        body: BlockStatement[598,627]
          body: ReturnStatement[602,624]
            argument: UnaryExpression[609,623] prefix operator="typeof"
              argument: Identifier[616,623] name="hoisted"
        test: Literal[635,636] value=0 raw="0"
      body[1]: VariableDeclaration[640,656] kind="var"
        declarations: VariableDeclarator[644,655]
          id: Identifier[644,651] name="hoisted"
          init: Literal[654,655] value=1 raw="1"
  body[9]: ExpressionStatement[659,739]
    expression: CallExpression[659,738]
      callee: MemberExpression[659,670]
        object: Identifier[659,666] name="console"
        property: Identifier[667,670] name="log"
      arguments[0]: CallExpression[671,675]
        callee: Identifier[671,673] name="f1"
      arguments[1]: CallExpression[677,682]
        callee: Identifier[677,679] name="f2"
        arguments: Literal[680,681] value=1 raw="1"
      arguments[2]: CallExpression[684,689]
        callee: Identifier[684,686] name="f2"
        arguments: Literal[687,688] value=0 raw="0"
      arguments[3]: CallExpression[691,696]
        callee: Identifier[691,693] name="f3"
        arguments: Literal[694,695] value=1 raw="1"
      arguments[4]: CallExpression[698,703]
        callee: Identifier[698,700] name="f3"
        arguments: Literal[701,702] value=0 raw="0"
      arguments[5]: CallExpression[705,709]
        callee: Identifier[705,707] name="f4"
      arguments[6]: CallExpression[711,716]
        callee: Identifier[711,713] name="f5"
        arguments: Literal[714,715] value=1 raw="1"
      arguments[7]: CallExpression[718,723]
        callee: Identifier[718,720] name="f5"
        arguments: Literal[721,722] value=2 raw="2"
      arguments[8]: CallExpression[725,730]
        callee: Identifier[725,727] name="f6"
        arguments: Literal[728,729] value=1 raw="1"
      arguments[9]: CallExpression[732,737]
        callee: Identifier[732,734] name="f6"
        arguments: Literal[735,736] value=2 raw="2"
  body[10]: ExpressionStatement[740,782]
    expression: CallExpression[740,781]
      callee: MemberExpression[740,751]
        object: Identifier[740,747] name="console"
        property: Identifier[748,751] name="log"
      arguments[0]: CallExpression[752,757]
        callee: Identifier[752,754] name="f7"
        arguments: Literal[755,756] value=1 raw="1"
      arguments[1]: CallExpression[759,764]
        callee: Identifier[759,761] name="f7"
        arguments: Literal[762,763] value=2 raw="2"
      arguments[2]: CallExpression[766,770]
        callee: Identifier[766,768] name="f8"
      arguments[3]: CallExpression[772,780]
        callee: MemberExpression[772,778]
          object: Identifier[772,773] name="e"
          property: Identifier[774,778] name="join"
```

## prints {"mode":"beautify"}: code

```
var e = [];
function f1(x) {
  do {
    e.push("a");
    return 1;
  } while (0);
  e.push("dead");
  return 2;
}
function f2(x) {
  do {
    if (x) continue;
    return 1;
  } while (0);
  return 2;
}
function f3(x) {
  l: {
    if (x) break l;
    return 1;
  }
  return 2;
}
function f4(x) {
  l: {
    return 1;
  }
  return 2;
}
function f5(x) {
  switch (x) {
    case 1:
      e.push("one");
    default:
      return 3;
  }
  return 4;
}
function f6(x) {
  switch (x) {
    case 1:
      break;
    default:
      return 3;
  }
  return 4;
}
function f7(x) {
  switch (x) {
    default:
      return 3;
    case 2:
  }
  return 4;
}
function f8() {
  do {
    return typeof hoisted;
  } while (0);
  var hoisted = 1;
}
console.log(f1(), f2(1), f2(0), f3(1), f3(0), f4(), f5(1), f5(2), f6(1), f6(2));
console.log(f7(1), f7(2), f8(), e.join());
```

## prints {"mode":"minify"}: code

```
var e=[];function f1(x){do{e.push("a");return 1}while(0);e.push("dead");return 2}function f2(x){do{if(x)continue;return 1}while(0);return 2}function f3(x){l:{if(x)break l;return 1}return 2}function f4(x){l:{return 1}return 2}function f5(x){switch(x){case 1:e.push("one");default:return 3}return 4}function f6(x){switch(x){case 1:break;default:return 3}return 4}function f7(x){switch(x){default:return 3;case 2:}return 4}function f8(){do{return typeof hoisted}while(0);var hoisted=1}console.log(f1(),f2(1),f2(0),f3(1),f3(0),f4(),f5(1),f5(2),f6(1),f6(2));console.log(f7(1),f7(2),f8(),e.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var e=[];function f2(x){if(!x)return 1;return 2}function f3(x){if(!x)return 1;return 2}function f5(x){return x===1&&e.push("one"),3}function f6(x){if(x!==1)return 3;return 4}function f7(x){if(x!==2)return 3;return 4}console.log(function(){return e.push("a"),1}(),f2(1),f2(0),f3(1),f3(0),1,f5(1),f5(2),f6(1),f6(2)),console.log(f7(1),f7(2),"undefined",e.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var e=[];function f1(x){return e.push("a"),1}function f2(x){if(!x)return 1;return 2}function f3(x){if(!x)return 1;return 2}function f4(x){return 1}function f5(x){return x===1&&e.push("one"),3}function f6(x){if(x!==1)return 3;return 4}function f7(x){if(x!==2)return 3;return 4}function f8(){return"undefined"}console.log(f1(),f2(1),f2(0),f3(1),f3(0),f4(),f5(1),f5(2),f6(1),f6(2)),console.log(f7(1),f7(2),f8(),e.join());
```

## prints {"mode":"copy"}: code

```
var e = [];
function f1(x) {
	do {
		e.push("a");
		return 1;
	} while (0);
	e.push("dead");
	return 2;
}
function f2(x) {
	do {
		if (x) continue;
		return 1;
	} while (0);
	return 2;
}
function f3(x) {
	l: {
		if (x) break l;
		return 1;
	}
	return 2;
}
function f4(x) {
	l: {
		return 1;
	}
	return 2;
}
function f5(x) {
	switch (x) {
		case 1:
			e.push("one");
		default:
			return 3;
	}
	return 4;
}
function f6(x) {
	switch (x) {
		case 1:
			break;
		default:
			return 3;
	}
	return 4;
}
function f7(x) {
	switch (x) {
		default:
			return 3;
		case 2:
	}
	return 4;
}
function f8() {
	do {
		return typeof hoisted;
	} while (0);
	var hoisted = 1;
}
console.log(f1(), f2(1), f2(0), f3(1), f3(0), f4(), f5(1), f5(2), f6(1), f6(2));
console.log(f7(1), f7(2), f8(), e.join());

```
