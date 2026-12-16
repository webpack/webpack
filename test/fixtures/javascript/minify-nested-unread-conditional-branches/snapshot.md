## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] ,[17,18] name[19,20] )[20,21] {[22,23] name[25,26] ?[27,28] false[29,34] :[35,36] ([37,38] name[38,39] =[40,41] name[42,43] )[43,44] ?[45,46] +/-[47,48] num[48,49] :[50,51] name[52,59] .[59,60] name[60,63] ([63,64] string[64,74|65,73]="selected" )[74,75] ;[75,76] name[78,85] .[85,86] name[86,89] ([89,90] string[90,97|91,96]="after" ,[97,98] name[99,100] )[100,101] ;[101,102] }[103,104] function[106,114] name[115,120] ([120,121] name[121,122] ,[122,123] name[124,125] )[125,126] {[127,128] return[130,136] name[137,138] ?[139,140] false[141,146] :[147,148] ([149,150] name[150,151] =[152,153] name[154,155] )[155,156] ?[157,158] +/-[159,160] num[160,161] :[162,163] name[164,171] .[171,172] name[172,175] ([175,176] string[176,183|177,182]="value" )[183,184] ;[184,185] }[186,187] name[189,195] ([195,196] num[196,197] ,[197,198] num[199,200] )[200,201] ;[201,202] name[203,209] ([209,210] num[210,211] ,[211,212] num[213,214] )[214,215] ;[215,216] name[217,223] ([223,224] num[224,225] ,[225,226] num[227,228] )[228,229] ;[229,230] name[231,238] .[238,239] name[239,242] ([242,243] name[243,248] ([248,249] num[249,250] ,[250,251] num[252,253] )[253,254] ,[254,255] name[256,261] ([261,262] num[262,263] ,[263,264] num[265,266] )[266,267] ,[267,268] name[269,274] ([274,275] num[275,276] ,[276,277] num[278,279] )[279,280] )[280,281] ;[281,282] function[284,292] name[293,300] ([300,301] name[301,305] ,[305,306] name[307,312] ,[312,313] name[314,318] )[318,319] {[320,321] name[323,327] ?[328,329] false[330,335] :[336,337] name[338,342] </>/<=/>=[343,344] name[345,350] ?[351,352] +/-[353,354] num[354,355] :[356,357] name[358,365] .[365,366] name[366,369] ([369,370] string[370,380|371,379]="compared" )[380,381] ;[381,382] }[383,384] const[386,391] name[392,399] =[400,401] {[402,403] name[405,412] ([412,413] )[413,414] {[415,416] name[419,426] .[426,427] name[427,430] ([430,431] string[431,440|432,439]="convert" )[440,441] ;[441,442] return[445,451] num[452,453] ;[453,454] }[456,457] }[458,459] ;[459,460] name[461,468] ([468,469] name[469,476] ,[476,477] num[478,479] ,[479,480] false[481,486] )[486,487] ;[487,488] name[489,496] ([496,497] name[497,504] ,[504,505] num[506,507] ,[507,508] false[509,514] )[514,515] ;[515,516] name[517,524] ([524,525] name[525,532] ,[532,533] num[534,535] ,[535,536] true[537,541] )[541,542] ;[542,543] function[545,553] name[554,562] ([562,563] name[563,564] ,[564,565] name[566,567] )[567,568] {[569,570] name[572,573] ?[574,575] name[576,577] ?[578,579] name[580,587] .[587,588] name[588,591] ([591,592] string[592,597|593,596]="and" )[597,598] :[599,600] num[601,602] :[603,604] num[605,606] ;[606,607] name[609,610] ?[611,612] num[613,614] :[615,616] name[617,618] ?[619,620] name[621,628] .[628,629] name[629,632] ([632,633] string[633,641|634,640]="or-and" )[641,642] :[643,644] num[645,646] ;[646,647] name[649,650] ?[651,652] name[653,654] ?[655,656] num[657,658] :[659,660] name[661,668] .[668,669] name[669,672] ([672,673] string[673,681|674,680]="and-or" )[681,682] :[683,684] num[685,686] ;[686,687] name[689,690] ?[691,692] name[693,700] .[700,701] name[701,704] ([704,705] string[705,716|706,715]="pure test" )[716,717] ?[718,719] num[720,721] :[722,723] num[724,725] :[726,727] num[728,729] ;[729,730] }[731,732] name[734,742] ([742,743] false[743,748] ,[748,749] false[750,755] )[755,756] ;[756,757] name[758,766] ([766,767] false[767,772] ,[772,773] true[774,778] )[778,779] ;[779,780] name[781,789] ([789,790] true[790,794] ,[794,795] false[796,801] )[801,802] ;[802,803] name[804,812] ([812,813] true[813,817] ,[817,818] true[819,823] )[823,824] ;[824,825] end=826
```

## parses: tree

```
Program[0,826] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,15] name="select"
    params[0]: Identifier[16,17] name="a"
    params[1]: Identifier[19,20] name="b"
    body: BlockStatement[22,104]
      body[0]: ExpressionStatement[25,76]
        expression: ConditionalExpression[25,75]
          test: Identifier[25,26] name="b"
          consequent: Literal[29,34] value=false raw="false"
          alternate: ConditionalExpression[37,75]
            test: AssignmentExpression[38,43] operator="="
              left: Identifier[38,39] name="b"
              right: Identifier[42,43] name="a"
            consequent: UnaryExpression[47,49] prefix operator="-"
              argument: Literal[48,49] value=1 raw="1"
            alternate: CallExpression[52,75]
              callee: MemberExpression[52,63]
                object: Identifier[52,59] name="console"
                property: Identifier[60,63] name="log"
              arguments: Literal[64,74] value="selected" raw="\"selected\""
      body[1]: ExpressionStatement[78,102]
        expression: CallExpression[78,101]
          callee: MemberExpression[78,89]
            object: Identifier[78,85] name="console"
            property: Identifier[86,89] name="log"
          arguments[0]: Literal[90,97] value="after" raw="\"after\""
          arguments[1]: Identifier[99,100] name="b"
  body[1]: FunctionDeclaration[106,187]
    id: Identifier[115,120] name="value"
    params[0]: Identifier[121,122] name="a"
    params[1]: Identifier[124,125] name="b"
    body: BlockStatement[127,187]
      body: ReturnStatement[130,185]
        argument: ConditionalExpression[137,184]
          test: Identifier[137,138] name="b"
          consequent: Literal[141,146] value=false raw="false"
          alternate: ConditionalExpression[149,184]
            test: AssignmentExpression[150,155] operator="="
              left: Identifier[150,151] name="b"
              right: Identifier[154,155] name="a"
            consequent: UnaryExpression[159,161] prefix operator="-"
              argument: Literal[160,161] value=1 raw="1"
            alternate: CallExpression[164,184]
              callee: MemberExpression[164,175]
                object: Identifier[164,171] name="console"
                property: Identifier[172,175] name="log"
              arguments: Literal[176,183] value="value" raw="\"value\""
  body[2]: ExpressionStatement[189,202]
    expression: CallExpression[189,201]
      callee: Identifier[189,195] name="select"
      arguments[0]: Literal[196,197] value=0 raw="0"
      arguments[1]: Literal[199,200] value=0 raw="0"
  body[3]: ExpressionStatement[203,216]
    expression: CallExpression[203,215]
      callee: Identifier[203,209] name="select"
      arguments[0]: Literal[210,211] value=1 raw="1"
      arguments[1]: Literal[213,214] value=0 raw="0"
  body[4]: ExpressionStatement[217,230]
    expression: CallExpression[217,229]
      callee: Identifier[217,223] name="select"
      arguments[0]: Literal[224,225] value=0 raw="0"
      arguments[1]: Literal[227,228] value=1 raw="1"
  body[5]: ExpressionStatement[231,282]
    expression: CallExpression[231,281]
      callee: MemberExpression[231,242]
        object: Identifier[231,238] name="console"
        property: Identifier[239,242] name="log"
      arguments[0]: CallExpression[243,254]
        callee: Identifier[243,248] name="value"
        arguments[0]: Literal[249,250] value=0 raw="0"
        arguments[1]: Literal[252,253] value=0 raw="0"
      arguments[1]: CallExpression[256,267]
        callee: Identifier[256,261] name="value"
        arguments[0]: Literal[262,263] value=1 raw="1"
        arguments[1]: Literal[265,266] value=0 raw="0"
      arguments[2]: CallExpression[269,280]
        callee: Identifier[269,274] name="value"
        arguments[0]: Literal[275,276] value=0 raw="0"
        arguments[1]: Literal[278,279] value=1 raw="1"
  body[6]: FunctionDeclaration[284,384]
    id: Identifier[293,300] name="compare"
    params[0]: Identifier[301,305] name="left"
    params[1]: Identifier[307,312] name="right"
    params[2]: Identifier[314,318] name="skip"
    body: BlockStatement[320,384]
      body: ExpressionStatement[323,382]
        expression: ConditionalExpression[323,381]
          test: Identifier[323,327] name="skip"
          consequent: Literal[330,335] value=false raw="false"
          alternate: ConditionalExpression[338,381]
            test: BinaryExpression[338,350] operator="<"
              left: Identifier[338,342] name="left"
              right: Identifier[345,350] name="right"
            consequent: UnaryExpression[353,355] prefix operator="-"
              argument: Literal[354,355] value=1 raw="1"
            alternate: CallExpression[358,381]
              callee: MemberExpression[358,369]
                object: Identifier[358,365] name="console"
                property: Identifier[366,369] name="log"
              arguments: Literal[370,380] value="compared" raw="\"compared\""
  body[7]: VariableDeclaration[386,460] kind="const"
    declarations: VariableDeclarator[392,459]
      id: Identifier[392,399] name="operand"
      init: ObjectExpression[402,459]
        properties: Property[405,457] method kind="init"
          key: Identifier[405,412] name="valueOf"
          value: FunctionExpression[412,457]
            body: BlockStatement[415,457]
              body[0]: ExpressionStatement[419,442]
                expression: CallExpression[419,441]
                  callee: MemberExpression[419,430]
                    object: Identifier[419,426] name="console"
                    property: Identifier[427,430] name="log"
                  arguments: Literal[431,440] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[445,454]
                argument: Literal[452,453] value=2 raw="2"
  body[8]: ExpressionStatement[461,488]
    expression: CallExpression[461,487]
      callee: Identifier[461,468] name="compare"
      arguments[0]: Identifier[469,476] name="operand"
      arguments[1]: Literal[478,479] value=3 raw="3"
      arguments[2]: Literal[481,486] value=false raw="false"
  body[9]: ExpressionStatement[489,516]
    expression: CallExpression[489,515]
      callee: Identifier[489,496] name="compare"
      arguments[0]: Identifier[497,504] name="operand"
      arguments[1]: Literal[506,507] value=1 raw="1"
      arguments[2]: Literal[509,514] value=false raw="false"
  body[10]: ExpressionStatement[517,543]
    expression: CallExpression[517,542]
      callee: Identifier[517,524] name="compare"
      arguments[0]: Identifier[525,532] name="operand"
      arguments[1]: Literal[534,535] value=1 raw="1"
      arguments[2]: Literal[537,541] value=true raw="true"
  body[11]: FunctionDeclaration[545,732]
    id: Identifier[554,562] name="compound"
    params[0]: Identifier[563,564] name="a"
    params[1]: Identifier[566,567] name="b"
    body: BlockStatement[569,732]
      body[0]: ExpressionStatement[572,607]
        expression: ConditionalExpression[572,606]
          test: Identifier[572,573] name="a"
          consequent: ConditionalExpression[576,602]
            test: Identifier[576,577] name="b"
            consequent: CallExpression[580,598]
              callee: MemberExpression[580,591]
                object: Identifier[580,587] name="console"
                property: Identifier[588,591] name="log"
              arguments: Literal[592,597] value="and" raw="\"and\""
            alternate: Literal[601,602] value=0 raw="0"
          alternate: Literal[605,606] value=0 raw="0"
      body[1]: ExpressionStatement[609,647]
        expression: ConditionalExpression[609,646]
          test: Identifier[609,610] name="a"
          consequent: Literal[613,614] value=0 raw="0"
          alternate: ConditionalExpression[617,646]
            test: Identifier[617,618] name="b"
            consequent: CallExpression[621,642]
              callee: MemberExpression[621,632]
                object: Identifier[621,628] name="console"
                property: Identifier[629,632] name="log"
              arguments: Literal[633,641] value="or-and" raw="\"or-and\""
            alternate: Literal[645,646] value=0 raw="0"
      body[2]: ExpressionStatement[649,687]
        expression: ConditionalExpression[649,686]
          test: Identifier[649,650] name="a"
          consequent: ConditionalExpression[653,682]
            test: Identifier[653,654] name="b"
            consequent: Literal[657,658] value=0 raw="0"
            alternate: CallExpression[661,682]
              callee: MemberExpression[661,672]
                object: Identifier[661,668] name="console"
                property: Identifier[669,672] name="log"
              arguments: Literal[673,681] value="and-or" raw="\"and-or\""
          alternate: Literal[685,686] value=0 raw="0"
      body[3]: ExpressionStatement[689,730]
        expression: ConditionalExpression[689,729]
          test: Identifier[689,690] name="a"
          consequent: ConditionalExpression[693,725]
            test: CallExpression[693,717]
              callee: MemberExpression[693,704]
                object: Identifier[693,700] name="console"
                property: Identifier[701,704] name="log"
              arguments: Literal[705,716] value="pure test" raw="\"pure test\""
            consequent: Literal[720,721] value=1 raw="1"
            alternate: Literal[724,725] value=2 raw="2"
          alternate: Literal[728,729] value=0 raw="0"
  body[12]: ExpressionStatement[734,757]
    expression: CallExpression[734,756]
      callee: Identifier[734,742] name="compound"
      arguments[0]: Literal[743,748] value=false raw="false"
      arguments[1]: Literal[750,755] value=false raw="false"
  body[13]: ExpressionStatement[758,780]
    expression: CallExpression[758,779]
      callee: Identifier[758,766] name="compound"
      arguments[0]: Literal[767,772] value=false raw="false"
      arguments[1]: Literal[774,778] value=true raw="true"
  body[14]: ExpressionStatement[781,803]
    expression: CallExpression[781,802]
      callee: Identifier[781,789] name="compound"
      arguments[0]: Literal[790,794] value=true raw="true"
      arguments[1]: Literal[796,801] value=false raw="false"
  body[15]: ExpressionStatement[804,825]
    expression: CallExpression[804,824]
      callee: Identifier[804,812] name="compound"
      arguments[0]: Literal[813,817] value=true raw="true"
      arguments[1]: Literal[819,823] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function select(a, b) {
  b ? false : (b = a) ? -1 : console.log("selected");
  console.log("after", b);
}
function value(a, b) {
  return b ? false : (b = a) ? -1 : console.log("value");
}
select(0, 0);
select(1, 0);
select(0, 1);
console.log(value(0, 0), value(1, 0), value(0, 1));
function compare(left, right, skip) {
  skip ? false : left < right ? -1 : console.log("compared");
}
const operand =
  {
    valueOf() {
      console.log("convert");
      return 2;
    }
  };
compare(operand, 3, false);
compare(operand, 1, false);
compare(operand, 1, true);
function compound(a, b) {
  a ? b ? console.log("and") : 0 : 0;
  a ? 0 : b ? console.log("or-and") : 0;
  a ? b ? 0 : console.log("and-or") : 0;
  a ? console.log("pure test") ? 1 : 2 : 0;
}
compound(false, false);
compound(false, true);
compound(true, false);
compound(true, true);
```

## prints {"mode":"minify"}: code

```
function select(a,b){b?false:(b=a)?-1:console.log("selected");console.log("after",b)}function value(a,b){return b?false:(b=a)?-1:console.log("value")}select(0,0);select(1,0);select(0,1);console.log(value(0,0),value(1,0),value(0,1));function compare(left,right,skip){skip?false:left<right?-1:console.log("compared")}const operand={valueOf(){console.log("convert");return 2}};compare(operand,3,false);compare(operand,1,false);compare(operand,1,true);function compound(a,b){a?b?console.log("and"):0:0;a?0:b?console.log("or-and"):0;a?b?0:console.log("and-or"):0;a?console.log("pure test")?1:2:0}compound(false,false);compound(false,true);compound(true,false);compound(true,true);
```

## prints {"compress":{"defaults":false,"conditionals":true,"side_effects":true},"mangle":false,"mode":"minify"}: code

```
function select(a,b){b||(b=a)||console.log("selected");console.log("after",b)}function value(a,b){return b?!1:a?-1:console.log("value")}select(0,0);select(1,0);select(0,1);console.log(value(0,0),value(1,0),value(0,1));function compare(left,right,skip){skip||left<right||console.log("compared")}const operand={valueOf:()=>(console.log("convert"),2)};compare(operand,3,!1);compare(operand,1,!1);compare(operand,1,!0);function compound(a,b){a&&b&&console.log("and");a||b&&console.log("or-and");a&&(b||console.log("and-or"));a&&console.log("pure test")}compound(!1,!1);compound(!1,!0);compound(!0,!1);compound(!0,!0);
```

## prints {"mode":"copy"}: code

```
function select(a, b) {
	b ? false : (b = a) ? -1 : console.log("selected");
	console.log("after", b);
}

function value(a, b) {
	return b ? false : (b = a) ? -1 : console.log("value");
}

select(0, 0);
select(1, 0);
select(0, 1);
console.log(value(0, 0), value(1, 0), value(0, 1));

function compare(left, right, skip) {
	skip ? false : left < right ? -1 : console.log("compared");
}

const operand = {
	valueOf() {
		console.log("convert");
		return 2;
	}
};
compare(operand, 3, false);
compare(operand, 1, false);
compare(operand, 1, true);

function compound(a, b) {
	a ? b ? console.log("and") : 0 : 0;
	a ? 0 : b ? console.log("or-and") : 0;
	a ? b ? 0 : console.log("and-or") : 0;
	a ? console.log("pure test") ? 1 : 2 : 0;
}

compound(false, false);
compound(false, true);
compound(true, false);
compound(true, true);

```
