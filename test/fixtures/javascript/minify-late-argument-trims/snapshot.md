## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,108|77,108|75,77]// var[109,112] name[113,116] =[117,118] [[119,120] ][120,121] ;[121,122] function[123,131] name[132,137] ([137,138] name[138,143] ,[143,144] name[145,151] )[151,152] {[153,154] switch[156,162] ([163,164] true[164,168] )[168,169] {[170,171] case[174,178] name[179,185] :[185,186] name[190,193] .[193,194] name[194,198] ([198,199] string[199,207|200,206]="second" )[207,208] ;[208,209] break[213,218] ;[218,219] case[222,226] name[227,232] :[232,233] default[236,243] :[243,244] name[248,251] .[251,252] name[252,256] ([256,257] string[257,266|258,265]="default" )[266,267] ;[267,268] }[270,271] }[272,273] function[274,282] name[283,290] ([290,291] name[291,296] ,[296,297] name[298,304] )[304,305] {[306,307] switch[309,315] ([316,317] true[317,321] )[321,322] {[323,324] case[327,331] name[332,338] :[338,339] return[343,349] name[350,359] [[359,360] num[360,361] ][361,362] ;[362,363] case[366,370] name[371,376] :[376,377] default[380,387] :[387,388] return[392,398] string[399,408|400,407]="default" ;[408,409] }[411,412] }[413,414] name[415,420] ([420,421] true[421,425] ,[425,426] false[427,432] )[432,433] ;[433,434] name[435,440] ([440,441] false[441,446] ,[446,447] true[448,452] )[452,453] ;[453,454] name[455,462] .[462,463] name[463,466] ([466,467] name[467,470] .[470,471] name[471,475] ([475,476] )[476,477] ,[477,478] name[479,486] ([486,487] string[487,493|488,492]="kept" ,[493,494] true[495,499] )[499,500] ,[500,501] name[502,509] ([509,510] string[510,517|511,516]="other" ,[517,518] false[519,524] )[524,525] )[525,526] ;[526,527] function[528,536] name[537,544] ([544,545] name[545,550] ,[550,551] name[552,558] )[558,559] {[560,561] name[563,566] .[566,567] name[567,571] ([571,572] name[572,578] )[578,579] ;[579,580] }[581,582] name[583,590] ([590,591] void[591,595] num[596,597] ,[597,598] string[599,605|600,604]="void" )[605,606] ;[606,607] name[608,615] .[615,616] name[616,619] ([619,620] ([622,623] function[623,631] ([632,633] name[633,638] ,[638,639] name[640,646] )[646,647] {[648,649] return[652,658] name[659,664] .[664,665] name[665,666] ?[667,668] string[669,672|670,671]="x" :[673,674] name[675,680] ;[680,681] }[683,684] )[684,685] ([685,686] {[686,687] name[688,689] :[689,690] num[691,692] }[693,694] )[694,695] ,[695,696] name[698,701] .[701,702] name[702,706] ([706,707] )[707,708] )[709,710] ;[710,711] end=712
```

## parses: tree

```
Program[0,712] sourceType="module"
  body[0]: VariableDeclaration[109,122] kind="var"
    declarations: VariableDeclarator[113,121]
      id: Identifier[113,116] name="log"
      init: ArrayExpression[119,121]
  body[1]: FunctionDeclaration[123,273]
    id: Identifier[132,137] name="cases"
    params[0]: Identifier[138,143] name="first"
    params[1]: Identifier[145,151] name="second"
    body: BlockStatement[153,273]
      body: SwitchStatement[156,271]
        discriminant: Literal[164,168] value=true raw="true"
        cases[0]: SwitchCase[174,219]
          test: Identifier[179,185] name="second"
          consequent[0]: ExpressionStatement[190,209]
            expression: CallExpression[190,208]
              callee: MemberExpression[190,198]
                object: Identifier[190,193] name="log"
                property: Identifier[194,198] name="push"
              arguments: Literal[199,207] value="second" raw="\"second\""
          consequent[1]: BreakStatement[213,219]
        cases[1]: SwitchCase[222,233]
          test: Identifier[227,232] name="first"
        cases[2]: SwitchCase[236,268]
          consequent: ExpressionStatement[248,268]
            expression: CallExpression[248,267]
              callee: MemberExpression[248,256]
                object: Identifier[248,251] name="log"
                property: Identifier[252,256] name="push"
              arguments: Literal[257,266] value="default" raw="\"default\""
  body[2]: FunctionDeclaration[274,414]
    id: Identifier[283,290] name="counted"
    params[0]: Identifier[291,296] name="first"
    params[1]: Identifier[298,304] name="second"
    body: BlockStatement[306,414]
      body: SwitchStatement[309,412]
        discriminant: Literal[317,321] value=true raw="true"
        cases[0]: SwitchCase[327,363]
          test: Identifier[332,338] name="second"
          consequent: ReturnStatement[343,363]
            argument: MemberExpression[350,362] computed
              object: Identifier[350,359] name="arguments"
              property: Literal[360,361] value=0 raw="0"
        cases[1]: SwitchCase[366,377]
          test: Identifier[371,376] name="first"
        cases[2]: SwitchCase[380,409]
          consequent: ReturnStatement[392,409]
            argument: Literal[399,408] value="default" raw="\"default\""
  body[3]: ExpressionStatement[415,434]
    expression: CallExpression[415,433]
      callee: Identifier[415,420] name="cases"
      arguments[0]: Literal[421,425] value=true raw="true"
      arguments[1]: Literal[427,432] value=false raw="false"
  body[4]: ExpressionStatement[435,454]
    expression: CallExpression[435,453]
      callee: Identifier[435,440] name="cases"
      arguments[0]: Literal[441,446] value=false raw="false"
      arguments[1]: Literal[448,452] value=true raw="true"
  body[5]: ExpressionStatement[455,527]
    expression: CallExpression[455,526]
      callee: MemberExpression[455,466]
        object: Identifier[455,462] name="console"
        property: Identifier[463,466] name="log"
      arguments[0]: CallExpression[467,477]
        callee: MemberExpression[467,475]
          object: Identifier[467,470] name="log"
          property: Identifier[471,475] name="join"
      arguments[1]: CallExpression[479,500]
        callee: Identifier[479,486] name="counted"
        arguments[0]: Literal[487,493] value="kept" raw="\"kept\""
        arguments[1]: Literal[495,499] value=true raw="true"
      arguments[2]: CallExpression[502,525]
        callee: Identifier[502,509] name="counted"
        arguments[0]: Literal[510,517] value="other" raw="\"other\""
        arguments[1]: Literal[519,524] value=false raw="false"
  body[6]: FunctionDeclaration[528,582]
    id: Identifier[537,544] name="ignored"
    params[0]: Identifier[545,550] name="first"
    params[1]: Identifier[552,558] name="second"
    body: BlockStatement[560,582]
      body: ExpressionStatement[563,580]
        expression: CallExpression[563,579]
          callee: MemberExpression[563,571]
            object: Identifier[563,566] name="log"
            property: Identifier[567,571] name="push"
          arguments: Identifier[572,578] name="second"
  body[7]: ExpressionStatement[583,607]
    expression: CallExpression[583,606]
      callee: Identifier[583,590] name="ignored"
      arguments[0]: UnaryExpression[591,597] prefix operator="void"
        argument: Literal[596,597] value=0 raw="0"
      arguments[1]: Literal[599,605] value="void" raw="\"void\""
  body[8]: ExpressionStatement[608,711]
    expression: CallExpression[608,710]
      callee: MemberExpression[608,619]
        object: Identifier[608,615] name="console"
        property: Identifier[616,619] name="log"
      arguments[0]: CallExpression[622,695]
        callee: FunctionExpression[623,684]
          params[0]: Identifier[633,638] name="value"
          params[1]: Identifier[640,646] name="unused"
          body: BlockStatement[648,684]
            body: ReturnStatement[652,681]
              argument: ConditionalExpression[659,680]
                test: MemberExpression[659,666]
                  object: Identifier[659,664] name="value"
                  property: Identifier[665,666] name="x"
                consequent: Literal[669,672] value="x" raw="\"x\""
                alternate: Identifier[675,680] name="value"
        arguments: ObjectExpression[686,694]
          properties: Property[688,692] kind="init"
            key: Identifier[688,689] name="x"
            value: Literal[691,692] value=1 raw="1"
      arguments[1]: CallExpression[698,708]
        callee: MemberExpression[698,706]
          object: Identifier[698,701] name="log"
          property: Identifier[702,706] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function cases(first, second) {
  switch (true) {
    case second:
      log.push("second");
      break;
    case first:
    default:
      log.push("default");
  }
}
function counted(first, second) {
  switch (true) {
    case second:
      return arguments[0];
    case first:
    default:
      return "default";
  }
}
cases(true, false);
cases(false, true);
console.log(log.join(), counted("kept", true), counted("other", false));
function ignored(first, second) {
  log.push(second);
}
ignored(void 0, "void");
console.log(
  function (value, unused) {
    return value.x ? "x" : value;
  }({ x: 1 }),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function cases(first,second){switch(true){case second:log.push("second");break;case first:default:log.push("default")}}function counted(first,second){switch(true){case second:return arguments[0];case first:default:return"default"}}cases(true,false);cases(false,true);console.log(log.join(),counted("kept",true),counted("other",false));function ignored(first,second){log.push(second)}ignored(void 0,"void");console.log(function(value,unused){return value.x?"x":value}({x:1}),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function cases(first,second){log.push(second!==!0?"default":"second")}function counted(first,second){return second!==!0?"default":arguments[0]}cases(!0,!1),cases(!1,!0),console.log(log.join(),counted("kept",!0),counted("other",!1));function ignored(first,second){log.push(second)}ignored(0,"void"),console.log(function(value){return value.x?"x":value}({x:1}),log.join());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
var log=[];function cases(first,second){log.push(second!==!0?"default":"second")}function counted(first,second){return second!==!0?"default":arguments[0]}cases(!0,!1),cases(!1,!0),console.log(log.join(),counted("kept",!0),counted("other",!1));function ignored(first,second){log.push(second)}ignored(void 0,"void"),console.log(function(value){return value.x?"x":value}({x:1}),log.join());
```

## prints {"mode":"minify","compress":{"keepClassnames":true,"keepFnames":true},"mangle":false}: code

```
var log=[];function cases(first,second){log.push(second!==!0?"default":"second")}function counted(first,second){return second!==!0?"default":arguments[0]}cases(!0,!1),cases(!1,!0),console.log(log.join(),counted("kept",!0),counted("other",!1));function ignored(first,second){log.push(second)}ignored(0,"void"),console.log(function(value){return value.x?"x":value}({x:1}),log.join());
```

## prints {"mode":"copy"}: code

```
// A parameter a later edit leaves unread takes `0`, but where `arguments`
// may still read what is passed.
var log = [];
function cases(first, second) {
	switch (true) {
		case second:
			log.push("second");
			break;
		case first:
		default:
			log.push("default");
	}
}
function counted(first, second) {
	switch (true) {
		case second:
			return arguments[0];
		case first:
		default:
			return "default";
	}
}
cases(true, false);
cases(false, true);
console.log(log.join(), counted("kept", true), counted("other", false));
function ignored(first, second) {
	log.push(second);
}
ignored(void 0, "void");
console.log(
	(function (value, unused) {
		return value.x ? "x" : value;
	})({ x: 1 }),
	log.join()
);

```
