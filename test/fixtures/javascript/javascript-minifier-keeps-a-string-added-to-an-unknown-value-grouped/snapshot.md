## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[25,32] ([32,33] )[33,34] {[35,36] name[39,42] .[42,43] name[43,47] ([47,48] string[48,51|49,50]="o" )[51,52] ;[52,53] return[56,62] string[63,66|64,65]="o" ;[66,67] }[69,70] }[71,72] ;[72,73] var[74,77] name[78,79] =[80,81] {[82,83] name[85,93] ([93,94] )[94,95] {[96,97] name[100,103] .[103,104] name[104,108] ([108,109] string[109,112|110,111]="b" )[112,113] ;[113,114] return[117,123] string[124,127|125,126]="b" ;[127,128] }[130,131] }[132,133] ;[133,134] function[135,143] name[144,151] ([151,152] name[152,153] ,[153,154] name[155,156] )[156,157] {[158,159] return[161,167] name[168,169] +/-[170,171] ([172,173] string[173,178|174,177]="in " +/-[179,180] name[181,182] )[182,183] ;[183,184] }[185,186] function[187,195] name[196,204] ([204,205] name[205,206] )[206,207] {[208,209] return[211,217] name[218,219] +/-[220,221] ([222,223] string[223,228|224,227]="in " +/-[229,230] name[231,232] )[232,233] ;[233,234] }[235,236] function[237,245] name[246,253] ([253,254] name[254,255] ,[255,256] name[257,258] )[258,259] {[260,261] return[263,269] typeof[270,276] name[277,278] +/-[279,280] ([281,282] num[282,283] +/-[284,285] name[286,287] )[287,288] ;[288,289] }[290,291] function[292,300] name[301,307] ([307,308] name[308,309] )[309,310] {[311,312] return[314,320] num[321,325]=100000000000000000000 +/-[326,327] ([328,329] string[329,334|330,333]="in " +/-[335,336] name[337,338] )[338,339] ;[339,340] }[341,342] function[343,351] name[352,358] ([358,359] name[359,360] ,[360,361] name[362,363] )[363,364] {[365,366] return[368,374] typeof[375,381] name[382,383] +/-[384,385] ([386,387] string[387,392|388,391]="in " +/-[393,394] string[395,398|396,397]="b" +/-[399,400] name[401,402] )[402,403] ;[403,404] }[405,406] name[407,414] .[414,415] name[415,418] ([418,419] name[419,426] ([426,427] name[427,428] ,[428,429] name[430,431] )[431,432] ,[432,433] name[434,442] ([442,443] name[443,444] )[444,445] ,[445,446] name[447,454] ([454,455] num[455,456] ,[456,457] num[458,459] )[459,460] ,[460,461] name[462,468] ([468,469] name[469,470] )[470,471] ,[471,472] name[473,479] ([479,480] num[480,481] ,[481,482] num[483,484] )[484,485] )[485,486] ;[486,487] name[488,495] .[495,496] name[496,499] ([499,500] name[500,503] .[503,504] name[504,508] ([508,509] )[509,510] )[510,511] ;[511,512] end=513
```

## parses: tree

```
Program[0,513] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,73] kind="var"
    declarations: VariableDeclarator[18,72]
      id: Identifier[18,19] name="o"
      init: ObjectExpression[22,72]
        properties: Property[25,70] method kind="init"
          key: Identifier[25,32] name="valueOf"
          value: FunctionExpression[32,70]
            body: BlockStatement[35,70]
              body[0]: ExpressionStatement[39,53]
                expression: CallExpression[39,52]
                  callee: MemberExpression[39,47]
                    object: Identifier[39,42] name="log"
                    property: Identifier[43,47] name="push"
                  arguments: Literal[48,51] value="o" raw="\"o\""
              body[1]: ReturnStatement[56,67]
                argument: Literal[63,66] value="o" raw="\"o\""
  body[2]: VariableDeclaration[74,134] kind="var"
    declarations: VariableDeclarator[78,133]
      id: Identifier[78,79] name="b"
      init: ObjectExpression[82,133]
        properties: Property[85,131] method kind="init"
          key: Identifier[85,93] name="toString"
          value: FunctionExpression[93,131]
            body: BlockStatement[96,131]
              body[0]: ExpressionStatement[100,114]
                expression: CallExpression[100,113]
                  callee: MemberExpression[100,108]
                    object: Identifier[100,103] name="log"
                    property: Identifier[104,108] name="push"
                  arguments: Literal[109,112] value="b" raw="\"b\""
              body[1]: ReturnStatement[117,128]
                argument: Literal[124,127] value="b" raw="\"b\""
  body[3]: FunctionDeclaration[135,186]
    id: Identifier[144,151] name="unknown"
    params[0]: Identifier[152,153] name="a"
    params[1]: Identifier[155,156] name="b"
    body: BlockStatement[158,186]
      body: ReturnStatement[161,184]
        argument: BinaryExpression[168,183] operator="+"
          left: Identifier[168,169] name="a"
          right: BinaryExpression[173,182] operator="+"
            left: Literal[173,178] value="in " raw="\"in \""
            right: Identifier[181,182] name="b"
  body[4]: FunctionDeclaration[187,236]
    id: Identifier[196,204] name="observed"
    params: Identifier[205,206] name="b"
    body: BlockStatement[208,236]
      body: ReturnStatement[211,234]
        argument: BinaryExpression[218,233] operator="+"
          left: Identifier[218,219] name="o"
          right: BinaryExpression[223,232] operator="+"
            left: Literal[223,228] value="in " raw="\"in \""
            right: Identifier[231,232] name="b"
  body[5]: FunctionDeclaration[237,291]
    id: Identifier[246,253] name="numeric"
    params[0]: Identifier[254,255] name="a"
    params[1]: Identifier[257,258] name="b"
    body: BlockStatement[260,291]
      body: ReturnStatement[263,289]
        argument: BinaryExpression[270,288] operator="+"
          left: UnaryExpression[270,278] prefix operator="typeof"
            argument: Identifier[277,278] name="a"
          right: BinaryExpression[282,287] operator="+"
            left: Literal[282,283] value=1 raw="1"
            right: Identifier[286,287] name="b"
  body[6]: FunctionDeclaration[292,342]
    id: Identifier[301,307] name="number"
    params: Identifier[308,309] name="b"
    body: BlockStatement[311,342]
      body: ReturnStatement[314,340]
        argument: BinaryExpression[321,339] operator="+"
          left: Literal[321,325] value=100000000000000000000 raw="1e20"
          right: BinaryExpression[329,338] operator="+"
            left: Literal[329,334] value="in " raw="\"in \""
            right: Identifier[337,338] name="b"
  body[7]: FunctionDeclaration[343,406]
    id: Identifier[352,358] name="folded"
    params[0]: Identifier[359,360] name="a"
    params[1]: Identifier[362,363] name="c"
    body: BlockStatement[365,406]
      body: ReturnStatement[368,404]
        argument: BinaryExpression[375,403] operator="+"
          left: UnaryExpression[375,383] prefix operator="typeof"
            argument: Identifier[382,383] name="a"
          right: BinaryExpression[387,402] operator="+"
            left: BinaryExpression[387,398] operator="+"
              left: Literal[387,392] value="in " raw="\"in \""
              right: Literal[395,398] value="b" raw="\"b\""
            right: Identifier[401,402] name="c"
  body[8]: ExpressionStatement[407,487]
    expression: CallExpression[407,486]
      callee: MemberExpression[407,418]
        object: Identifier[407,414] name="console"
        property: Identifier[415,418] name="log"
      arguments[0]: CallExpression[419,432]
        callee: Identifier[419,426] name="unknown"
        arguments[0]: Identifier[427,428] name="o"
        arguments[1]: Identifier[430,431] name="b"
      arguments[1]: CallExpression[434,445]
        callee: Identifier[434,442] name="observed"
        arguments: Identifier[443,444] name="b"
      arguments[2]: CallExpression[447,460]
        callee: Identifier[447,454] name="numeric"
        arguments[0]: Literal[455,456] value=1 raw="1"
        arguments[1]: Literal[458,459] value=2 raw="2"
      arguments[3]: CallExpression[462,471]
        callee: Identifier[462,468] name="number"
        arguments: Identifier[469,470] name="b"
      arguments[4]: CallExpression[473,485]
        callee: Identifier[473,479] name="folded"
        arguments[0]: Literal[480,481] value=1 raw="1"
        arguments[1]: Literal[483,484] value=2 raw="2"
  body[9]: ExpressionStatement[488,512]
    expression: CallExpression[488,511]
      callee: MemberExpression[488,499]
        object: Identifier[488,495] name="console"
        property: Identifier[496,499] name="log"
      arguments: CallExpression[500,510]
        callee: MemberExpression[500,508]
          object: Identifier[500,503] name="log"
          property: Identifier[504,508] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var o =
  {
    valueOf() {
      log.push("o");
      return "o";
    }
  };
var b =
  {
    toString() {
      log.push("b");
      return "b";
    }
  };
function unknown(a, b) {
  return a + ("in " + b);
}
function observed(b) {
  return o + ("in " + b);
}
function numeric(a, b) {
  return typeof a + (1 + b);
}
function number(b) {
  return 1e20 + ("in " + b);
}
function folded(a, c) {
  return typeof a + ("in " + "b" + c);
}
console.log(unknown(o, b), observed(b), numeric(1, 2), number(b), folded(1, 2));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var o={valueOf(){log.push("o");return"o"}};var b={toString(){log.push("b");return"b"}};function unknown(a,b){return a+("in "+b)}function observed(b){return o+("in "+b)}function numeric(a,b){return typeof a+(1+b)}function number(b){return 1e20+("in "+b)}function folded(a,c){return typeof a+("in "+"b"+c)}console.log(unknown(o,b),observed(b),numeric(1,2),number(b),folded(1,2));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],o={valueOf:()=>(log.push("o"),"o")},b={toString:()=>(log.push("b"),"b")};function unknown(a,b){return a+("in "+b)}function observed(b){return o+("in "+b)}function numeric(a,b){return typeof a+(1+b)}function number(b){return 1e20+("in "+b)}function folded(a,c){return typeof a+("in b"+c)}console.log(unknown(o,b),observed(b),numeric(1,2),number(b),folded(1,2)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var o = {
	valueOf() {
		log.push("o");
		return "o";
	}
};
var b = {
	toString() {
		log.push("b");
		return "b";
	}
};
function unknown(a, b) {
	return a + ("in " + b);
}
function observed(b) {
	return o + ("in " + b);
}
function numeric(a, b) {
	return typeof a + (1 + b);
}
function number(b) {
	return 1e20 + ("in " + b);
}
function folded(a, c) {
	return typeof a + ("in " + "b" + c);
}
console.log(unknown(o, b), observed(b), numeric(1, 2), number(b), folded(1, 2));
console.log(log.join());

```
