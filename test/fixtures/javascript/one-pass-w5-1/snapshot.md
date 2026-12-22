## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] name[14,19] )[19,20] =>[21,23] {[24,25] if[27,29] ([30,31] name[31,36] )[36,37] {[38,39] return[42,48] string[49,54|50,53]="yes" ;[54,55] }[57,58] else[59,63] {[64,65] return[68,74] string[75,79|76,78]="no" ;[79,80] }[82,83] }[84,85] ;[85,86] const[87,92] name[93,98] =[99,100] ([101,102] name[102,107] )[107,108] =>[109,111] {[112,113] if[115,117] ([118,119] name[119,124] ==/!=/===/!==[125,128] num[129,130] )[130,131] {[132,133] return[136,142] string[143,148|144,147]="one" ;[148,149] }[151,152] else[153,157] if[158,160] ([161,162] name[162,167] ==/!=/===/!==[168,171] num[172,173] )[173,174] {[175,176] return[179,185] string[186,191|187,190]="two" ;[191,192] }[194,195] else[196,200] {[201,202] return[205,211] string[212,218|213,217]="many" ;[218,219] }[221,222] return[224,230] string[231,238|232,237]="never" ;[238,239] }[240,241] ;[241,242] const[243,248] name[249,255] =[256,257] ([258,259] name[259,264] )[264,265] =>[266,268] {[269,270] if[272,274] ([275,276] {[276,277] name[278,279] :[279,280] name[281,286] }[287,288] .[288,289] name[289,290] )[290,291] return[292,298] num[299,300] ;[300,301] else[303,307] return[308,314] num[315,316] ;[316,317] }[318,319] ;[319,320] const[321,326] name[327,334] =[335,336] ([337,338] name[338,343] )[343,344] =>[345,347] {[348,349] if[351,353] ([354,355] name[355,360] )[360,361] return[362,368] name[369,374] ;[374,375] else[377,381] return[382,388] num[389,390] ;[390,391] var[393,396] name[397,402] =[403,404] num[405,406] ;[406,407] }[408,409] ;[409,410] const[411,416] name[417,423] =[424,425] ([426,427] name[427,432] )[432,433] =>[434,436] {[437,438] if[440,442] ([443,444] [[444,445] {[445,446] name[447,448] :[448,449] name[450,455] }[456,457] ][457,458] [[458,459] num[459,460] ][460,461] .[461,462] name[462,463] ([463,464] )[464,465] )[465,466] return[467,473] num[474,475] ;[475,476] return[478,484] num[485,486] ;[486,487] }[488,489] ;[489,490] name[491,498] .[498,499] name[499,502] ([502,503] name[503,507] ([507,508] num[508,509] )[509,510] ,[510,511] name[512,516] ([516,517] num[517,518] )[518,519] ,[519,520] name[521,526] ([526,527] num[527,528] )[528,529] ,[529,530] name[531,536] ([536,537] num[537,538] )[538,539] ,[539,540] name[541,546] ([546,547] num[547,548] )[548,549] )[549,550] ;[550,551] name[552,559] .[559,560] name[560,563] ([563,564] name[564,570] ([570,571] num[571,572] )[572,573] ,[573,574] name[575,581] ([581,582] num[582,583] )[583,584] ,[584,585] name[586,593] ([593,594] num[594,595] )[595,596] ,[596,597] name[598,605] ([605,606] num[606,607] )[607,608] ,[608,609] name[610,616] ([616,617] ([617,618] )[618,619] =>[620,622] num[623,624] )[624,625] ,[625,626] name[627,633] ([633,634] ([634,635] )[635,636] =>[637,639] num[640,641] )[641,642] )[642,643] ;[643,644] end=645
```

## parses: tree

```
Program[0,645] sourceType="module"
  body[0]: VariableDeclaration[0,86] kind="const"
    declarations: VariableDeclarator[6,85]
      id: Identifier[6,10] name="pick"
      init: ArrowFunctionExpression[13,85]
        params: Identifier[14,19] name="value"
        body: BlockStatement[24,85]
          body: IfStatement[27,83]
            test: Identifier[31,36] name="value"
            consequent: BlockStatement[38,58]
              body: ReturnStatement[42,55]
                argument: Literal[49,54] value="yes" raw="\"yes\""
            alternate: BlockStatement[64,83]
              body: ReturnStatement[68,80]
                argument: Literal[75,79] value="no" raw="\"no\""
  body[1]: VariableDeclaration[87,242] kind="const"
    declarations: VariableDeclarator[93,241]
      id: Identifier[93,98] name="chain"
      init: ArrowFunctionExpression[101,241]
        params: Identifier[102,107] name="value"
        body: BlockStatement[112,241]
          body[0]: IfStatement[115,222]
            test: BinaryExpression[119,130] operator="==="
              left: Identifier[119,124] name="value"
              right: Literal[129,130] value=1 raw="1"
            consequent: BlockStatement[132,152]
              body: ReturnStatement[136,149]
                argument: Literal[143,148] value="one" raw="\"one\""
            alternate: IfStatement[158,222]
              test: BinaryExpression[162,173] operator="==="
                left: Identifier[162,167] name="value"
                right: Literal[172,173] value=2 raw="2"
              consequent: BlockStatement[175,195]
                body: ReturnStatement[179,192]
                  argument: Literal[186,191] value="two" raw="\"two\""
              alternate: BlockStatement[201,222]
                body: ReturnStatement[205,219]
                  argument: Literal[212,218] value="many" raw="\"many\""
          body[1]: ReturnStatement[224,239]
            argument: Literal[231,238] value="never" raw="\"never\""
  body[2]: VariableDeclaration[243,320] kind="const"
    declarations: VariableDeclarator[249,319]
      id: Identifier[249,255] name="object"
      init: ArrowFunctionExpression[258,319]
        params: Identifier[259,264] name="value"
        body: BlockStatement[269,319]
          body: IfStatement[272,317]
            test: MemberExpression[276,290]
              object: ObjectExpression[276,288]
                properties: Property[278,286] kind="init"
                  key: Identifier[278,279] name="a"
                  value: Identifier[281,286] name="value"
              property: Identifier[289,290] name="a"
            consequent: ReturnStatement[292,301]
              argument: Literal[299,300] value=1 raw="1"
            alternate: ReturnStatement[308,317]
              argument: Literal[315,316] value=2 raw="2"
  body[3]: VariableDeclaration[321,410] kind="const"
    declarations: VariableDeclarator[327,409]
      id: Identifier[327,334] name="hoisted"
      init: ArrowFunctionExpression[337,409]
        params: Identifier[338,343] name="value"
        body: BlockStatement[348,409]
          body[0]: IfStatement[351,391]
            test: Identifier[355,360] name="value"
            consequent: ReturnStatement[362,375]
              argument: Identifier[369,374] name="later"
            alternate: ReturnStatement[382,391]
              argument: Literal[389,390] value=2 raw="2"
          body[1]: VariableDeclaration[393,407] kind="var"
            declarations: VariableDeclarator[397,406]
              id: Identifier[397,402] name="later"
              init: Literal[405,406] value=1 raw="1"
  body[4]: VariableDeclaration[411,490] kind="const"
    declarations: VariableDeclarator[417,489]
      id: Identifier[417,423] name="folded"
      init: ArrowFunctionExpression[426,489]
        params: Identifier[427,432] name="value"
        body: BlockStatement[437,489]
          body[0]: IfStatement[440,476]
            test: CallExpression[444,465]
              callee: MemberExpression[444,463]
                object: MemberExpression[444,461] computed
                  object: ArrayExpression[444,458]
                    elements: ObjectExpression[445,457]
                      properties: Property[447,455] kind="init"
                        key: Identifier[447,448] name="a"
                        value: Identifier[450,455] name="value"
                  property: Literal[459,460] value=0 raw="0"
                property: Identifier[462,463] name="a"
            consequent: ReturnStatement[467,476]
              argument: Literal[474,475] value=1 raw="1"
          body[1]: ReturnStatement[478,487]
            argument: Literal[485,486] value=2 raw="2"
  body[5]: ExpressionStatement[491,551]
    expression: CallExpression[491,550]
      callee: MemberExpression[491,502]
        object: Identifier[491,498] name="console"
        property: Identifier[499,502] name="log"
      arguments[0]: CallExpression[503,510]
        callee: Identifier[503,507] name="pick"
        arguments: Literal[508,509] value=1 raw="1"
      arguments[1]: CallExpression[512,519]
        callee: Identifier[512,516] name="pick"
        arguments: Literal[517,518] value=0 raw="0"
      arguments[2]: CallExpression[521,529]
        callee: Identifier[521,526] name="chain"
        arguments: Literal[527,528] value=1 raw="1"
      arguments[3]: CallExpression[531,539]
        callee: Identifier[531,536] name="chain"
        arguments: Literal[537,538] value=2 raw="2"
      arguments[4]: CallExpression[541,549]
        callee: Identifier[541,546] name="chain"
        arguments: Literal[547,548] value=3 raw="3"
  body[6]: ExpressionStatement[552,644]
    expression: CallExpression[552,643]
      callee: MemberExpression[552,563]
        object: Identifier[552,559] name="console"
        property: Identifier[560,563] name="log"
      arguments[0]: CallExpression[564,573]
        callee: Identifier[564,570] name="object"
        arguments: Literal[571,572] value=1 raw="1"
      arguments[1]: CallExpression[575,584]
        callee: Identifier[575,581] name="object"
        arguments: Literal[582,583] value=0 raw="0"
      arguments[2]: CallExpression[586,596]
        callee: Identifier[586,593] name="hoisted"
        arguments: Literal[594,595] value=1 raw="1"
      arguments[3]: CallExpression[598,608]
        callee: Identifier[598,605] name="hoisted"
        arguments: Literal[606,607] value=0 raw="0"
      arguments[4]: CallExpression[610,625]
        callee: Identifier[610,616] name="folded"
        arguments: ArrowFunctionExpression[617,624] expression
          body: Literal[623,624] value=1 raw="1"
      arguments[5]: CallExpression[627,642]
        callee: Identifier[627,633] name="folded"
        arguments: ArrowFunctionExpression[634,641] expression
          body: Literal[640,641] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const pick = (value) => {
  if (value) {
    return "yes";
  } else {
    return "no";
  }
};
const chain = (value) => {
  if (value === 1) {
    return "one";
  } else if (value === 2) {
    return "two";
  } else {
    return "many";
  }
  return "never";
};
const object = (value) => {
  if ({ a: value }.a) return 1; else return 2;
};
const hoisted = (value) => {
  if (value) return later; else return 2;
  var later = 1;
};
const folded = (value) => {
  if ([{ a: value }][0].a()) return 1;
  return 2;
};
console.log(pick(1), pick(0), chain(1), chain(2), chain(3));
console.log(
  object(1),
  object(0),
  hoisted(1),
  hoisted(0),
  folded(() => 1),
  folded(() => 0)
);
```

## prints {"mode":"minify"}: code

```
const pick=value=>{if(value){return"yes"}else{return"no"}};const chain=value=>{if(value===1){return"one"}else if(value===2){return"two"}else{return"many"}return"never"};const object=value=>{if({a:value}.a)return 1;else return 2};const hoisted=value=>{if(value)return later;else return 2;var later=1};const folded=value=>{if([{a:value}][0].a())return 1;return 2};console.log(pick(1),pick(0),chain(1),chain(2),chain(3));console.log(object(1),object(0),hoisted(1),hoisted(0),folded(()=>1),folded(()=>0));
```

## prints {"mode":"copy"}: code

```
const pick = (value) => {
	if (value) {
		return "yes";
	} else {
		return "no";
	}
};
const chain = (value) => {
	if (value === 1) {
		return "one";
	} else if (value === 2) {
		return "two";
	} else {
		return "many";
	}
	return "never";
};
const object = (value) => {
	if ({ a: value }.a) return 1;
	else return 2;
};
const hoisted = (value) => {
	if (value) return later;
	else return 2;
	var later = 1;
};
const folded = (value) => {
	if ([{ a: value }][0].a()) return 1;
	return 2;
};
console.log(pick(1), pick(0), chain(1), chain(2), chain(3));
console.log(object(1), object(0), hoisted(1), hoisted(0), folded(() => 1), folded(() => 0));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const pick=value=>value?"yes":"no",chain=value=>value===1?"one":value===2?"two":"many",object=value=>value?1:2,hoisted=value=>value?void 0:2,folded=value=>({a:value}.a()?1:2);console.log(pick(1),pick(0),chain(1),chain(2),chain(3)),console.log(object(1),object(0),hoisted(1),hoisted(0),folded(()=>1),folded(()=>0));
```
