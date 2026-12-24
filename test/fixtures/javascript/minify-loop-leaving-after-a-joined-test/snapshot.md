## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] ,[32,33] name[34,39] )[39,40] {[41,42] name[44,47] .[47,48] name[48,52] ([52,53] name[53,57] )[57,58] ;[58,59] return[61,67] name[68,73] ;[73,74] }[75,76] function[77,85] name[86,92] ([92,93] )[93,94] {[95,96] while[98,103] ([104,105] num[105,106] )[106,107] {[108,109] if[112,114] ([115,116] name[116,120] ([120,121] string[121,124|122,123]="a" ,[124,125] num[126,127] )[127,128] )[128,129] break[130,135] ;[135,136] break[139,144] ;[144,145] }[147,148] }[149,150] function[151,159] name[160,166] ([166,167] )[167,168] {[169,170] while[172,177] ([178,179] name[179,183] ([183,184] string[184,187|185,186]="b" ,[187,188] num[189,190] )[190,191] )[191,192] {[193,194] if[197,199] ([200,201] name[201,205] ([205,206] string[206,209|207,208]="c" ,[209,210] num[211,212] )[212,213] )[213,214] break[215,220] ;[220,221] break[224,229] ;[229,230] }[232,233] }[234,235] function[236,244] name[245,251] ([251,252] )[252,253] {[254,255] for[257,260] ([261,262] ;[262,263] name[264,268] ([268,269] string[269,272|270,271]="d" ,[272,273] num[274,275] )[275,276] ;[276,277] )[278,279] {[280,281] if[284,286] ([287,288] name[288,292] ([292,293] string[293,296|294,295]="e" ,[296,297] num[298,299] )[299,300] )[300,301] break[302,307] ;[307,308] break[311,316] ;[316,317] }[319,320] }[321,322] function[323,331] name[332,340] ([340,341] name[341,346] )[346,347] {[348,349] while[351,356] ([357,358] num[358,359] )[359,360] {[361,362] name[365,370] =[371,372] name[373,377] ([377,378] string[378,381|379,380]="f" ,[381,382] num[383,384] )[384,385] ;[385,386] if[389,391] ([392,393] name[393,398] )[398,399] break[400,405] ;[405,406] break[409,414] ;[414,415] }[417,418] return[420,426] name[427,432] ;[432,433] }[434,435] name[436,442] ([442,443] )[443,444] ;[444,445] name[446,452] ([452,453] )[453,454] ;[454,455] name[456,462] ([462,463] )[463,464] ;[464,465] name[466,469] .[469,470] name[470,474] ([474,475] name[475,483] ([483,484] num[484,485] )[485,486] )[486,487] ;[487,488] name[489,496] .[496,497] name[497,500] ([500,501] name[501,504] .[504,505] name[505,509] ([509,510] )[510,511] )[511,512] ;[512,513] end=514
```

## parses: tree

```
Program[0,514] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,76]
    id: Identifier[23,27] name="step"
    params[0]: Identifier[28,32] name="name"
    params[1]: Identifier[34,39] name="value"
    body: BlockStatement[41,76]
      body[0]: ExpressionStatement[44,59]
        expression: CallExpression[44,58]
          callee: MemberExpression[44,52]
            object: Identifier[44,47] name="log"
            property: Identifier[48,52] name="push"
          arguments: Identifier[53,57] name="name"
      body[1]: ReturnStatement[61,74]
        argument: Identifier[68,73] name="value"
  body[2]: FunctionDeclaration[77,150]
    id: Identifier[86,92] name="always"
    body: BlockStatement[95,150]
      body: WhileStatement[98,148]
        test: Literal[105,106] value=1 raw="1"
        body: BlockStatement[108,148]
          body[0]: IfStatement[112,136]
            test: CallExpression[116,128]
              callee: Identifier[116,120] name="step"
              arguments[0]: Literal[121,124] value="a" raw="\"a\""
              arguments[1]: Literal[126,127] value=0 raw="0"
            consequent: BreakStatement[130,136]
          body[1]: BreakStatement[139,145]
  body[3]: FunctionDeclaration[151,235]
    id: Identifier[160,166] name="tested"
    body: BlockStatement[169,235]
      body: WhileStatement[172,233]
        test: CallExpression[179,191]
          callee: Identifier[179,183] name="step"
          arguments[0]: Literal[184,187] value="b" raw="\"b\""
          arguments[1]: Literal[189,190] value=1 raw="1"
        body: BlockStatement[193,233]
          body[0]: IfStatement[197,221]
            test: CallExpression[201,213]
              callee: Identifier[201,205] name="step"
              arguments[0]: Literal[206,209] value="c" raw="\"c\""
              arguments[1]: Literal[211,212] value=0 raw="0"
            consequent: BreakStatement[215,221]
          body[1]: BreakStatement[224,230]
  body[4]: FunctionDeclaration[236,322]
    id: Identifier[245,251] name="headed"
    body: BlockStatement[254,322]
      body: ForStatement[257,320]
        test: CallExpression[264,276]
          callee: Identifier[264,268] name="step"
          arguments[0]: Literal[269,272] value="d" raw="\"d\""
          arguments[1]: Literal[274,275] value=1 raw="1"
        body: BlockStatement[280,320]
          body[0]: IfStatement[284,308]
            test: CallExpression[288,300]
              callee: Identifier[288,292] name="step"
              arguments[0]: Literal[293,296] value="e" raw="\"e\""
              arguments[1]: Literal[298,299] value=1 raw="1"
            consequent: BreakStatement[302,308]
          body[1]: BreakStatement[311,317]
  body[5]: FunctionDeclaration[323,435]
    id: Identifier[332,340] name="assigned"
    params: Identifier[341,346] name="value"
    body: BlockStatement[348,435]
      body[0]: WhileStatement[351,418]
        test: Literal[358,359] value=1 raw="1"
        body: BlockStatement[361,418]
          body[0]: ExpressionStatement[365,386]
            expression: AssignmentExpression[365,385] operator="="
              left: Identifier[365,370] name="value"
              right: CallExpression[373,385]
                callee: Identifier[373,377] name="step"
                arguments[0]: Literal[378,381] value="f" raw="\"f\""
                arguments[1]: Literal[383,384] value=2 raw="2"
          body[1]: IfStatement[389,406]
            test: Identifier[393,398] name="value"
            consequent: BreakStatement[400,406]
          body[2]: BreakStatement[409,415]
      body[1]: ReturnStatement[420,433]
        argument: Identifier[427,432] name="value"
  body[6]: ExpressionStatement[436,445]
    expression: CallExpression[436,444]
      callee: Identifier[436,442] name="always"
  body[7]: ExpressionStatement[446,455]
    expression: CallExpression[446,454]
      callee: Identifier[446,452] name="tested"
  body[8]: ExpressionStatement[456,465]
    expression: CallExpression[456,464]
      callee: Identifier[456,462] name="headed"
  body[9]: ExpressionStatement[466,488]
    expression: CallExpression[466,487]
      callee: MemberExpression[466,474]
        object: Identifier[466,469] name="log"
        property: Identifier[470,474] name="push"
      arguments: CallExpression[475,486]
        callee: Identifier[475,483] name="assigned"
        arguments: Literal[484,485] value=1 raw="1"
  body[10]: ExpressionStatement[489,513]
    expression: CallExpression[489,512]
      callee: MemberExpression[489,500]
        object: Identifier[489,496] name="console"
        property: Identifier[497,500] name="log"
      arguments: CallExpression[501,511]
        callee: MemberExpression[501,509]
          object: Identifier[501,504] name="log"
          property: Identifier[505,509] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function step(name, value) {
  log.push(name);
  return value;
}
function always() {
  while (1) {
    if (step("a", 0)) break;
    break;
  }
}
function tested() {
  while (step("b", 1)) {
    if (step("c", 0)) break;
    break;
  }
}
function headed() {
  for (;step("d", 1);) {
    if (step("e", 1)) break;
    break;
  }
}
function assigned(value) {
  while (1) {
    value = step("f", 2);
    if (value) break;
    break;
  }
  return value;
}
always();
tested();
headed();
log.push(assigned(1));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function step(name,value){log.push(name);return value}function always(){while(1){if(step("a",0))break;break}}function tested(){while(step("b",1)){if(step("c",0))break;break}}function headed(){for(;step("d",1);){if(step("e",1))break;break}}function assigned(value){while(1){value=step("f",2);if(value)break;break}return value}always();tested();headed();log.push(assigned(1));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function step(e,a){return log.push(e),a}function always(){for(;!step("a",0);)break}function tested(){for(;step("b",1)&&!step("c",0);)break}function headed(){for(;step("d",1)&&!step("e",1);)break}function assigned(e){for(;!(e=step("f",2));)break;return e}always(),tested(),headed(),log.push(assigned(1)),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function step(name,value){return log.push(name),value}for(;!step("a",0);)break;for(;step("b",1)&&!step("c",0);)break;for(;step("d",1)&&!step("e",1);)break;log.push(function(value){for(;!(value=step("f",2));)break;return value}(1)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function step(name, value) {
	log.push(name);
	return value;
}
function always() {
	while (1) {
		if (step("a", 0)) break;
		break;
	}
}
function tested() {
	while (step("b", 1)) {
		if (step("c", 0)) break;
		break;
	}
}
function headed() {
	for (; step("d", 1); ) {
		if (step("e", 1)) break;
		break;
	}
}
function assigned(value) {
	while (1) {
		value = step("f", 2);
		if (value) break;
		break;
	}
	return value;
}
always();
tested();
headed();
log.push(assigned(1));
console.log(log.join());

```
