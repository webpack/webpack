## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,31] ,[31,32] name[33,34] ,[34,35] name[36,37] )[37,38] {[39,40] var[42,45] name[46,47] =[48,49] num[50,51] ;[51,52] if[54,56] ([57,58] name[58,59] )[59,60] {[61,62] while[65,70] ([71,72] name[72,73] &&[74,76] name[77,78] ++/--[78,80] </>/<=/>=[81,82] num[83,84] )[84,85] {[86,87] if[91,93] ([94,95] name[95,96] )[96,97] {[98,99] name[104,107] .[107,108] name[108,112] ([112,113] string[113,119|114,118]="loop" )[119,120] ;[120,121] }[125,126] }[129,130] }[132,133] else[134,138] {[139,140] name[143,146] .[146,147] name[147,151] ([151,152] string[152,158|153,157]="else" )[158,159] ;[159,160] }[162,163] }[164,165] function[166,174] name[175,181] ([181,182] name[182,183] ,[183,184] name[185,186] )[186,187] {[188,189] if[191,193] ([194,195] !/~[195,196] ([196,197] ([197,198] name[198,199] ==/!=/===/!==[200,202] num[203,204] )[204,205] |[206,207] ([208,209] name[209,210] ==/!=/===/!==[211,213] num[214,215] )[215,216] )[216,217] )[217,218] {[219,220] }[222,223] else[224,228] {[229,230] name[233,236] .[236,237] name[237,241] ([241,242] string[242,250|243,249]="either" )[250,251] ;[251,252] }[254,255] }[256,257] function[258,266] name[267,271] ([271,272] name[272,273] ,[273,274] name[275,276] )[276,277] {[278,279] if[281,283] ([284,285] !/~[285,286] ([286,287] name[287,288] ==/!=/===/!==[289,291] num[292,293] &&[294,296] name[297,298] ==/!=/===/!==[299,301] num[302,303] )[303,304] )[304,305] {[306,307] }[309,310] else[311,315] {[316,317] name[320,323] .[323,324] name[324,328] ([328,329] string[329,335|330,334]="both" )[335,336] ;[336,337] }[339,340] }[341,342] name[343,349] ([349,350] num[350,351] ,[351,352] num[353,354] ,[354,355] num[356,357] )[357,358] ;[358,359] name[360,366] ([366,367] num[367,368] ,[368,369] num[370,371] ,[371,372] num[373,374] )[374,375] ;[375,376] name[377,383] ([383,384] num[384,385] ,[385,386] num[387,388] ,[388,389] num[390,391] )[391,392] ;[392,393] name[394,400] ([400,401] num[401,402] ,[402,403] num[404,405] )[405,406] ;[406,407] name[408,414] ([414,415] num[415,416] ,[416,417] num[418,419] )[419,420] ;[420,421] name[422,426] ([426,427] num[427,428] ,[428,429] num[430,431] )[431,432] ;[432,433] name[434,438] ([438,439] num[439,440] ,[440,441] num[442,443] )[443,444] ;[444,445] name[446,453] .[453,454] name[454,457] ([457,458] name[458,461] .[461,462] name[462,466] ([466,467] )[467,468] )[468,469] ;[469,470] end=471
```

## parses: tree

```
Program[0,471] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,165]
    id: Identifier[23,29] name="looped"
    params[0]: Identifier[30,31] name="a"
    params[1]: Identifier[33,34] name="b"
    params[2]: Identifier[36,37] name="c"
    body: BlockStatement[39,165]
      body[0]: VariableDeclaration[42,52] kind="var"
        declarations: VariableDeclarator[46,51]
          id: Identifier[46,47] name="n"
          init: Literal[50,51] value=2 raw="2"
      body[1]: IfStatement[54,163]
        test: Identifier[58,59] name="a"
        consequent: BlockStatement[61,133]
          body: WhileStatement[65,130]
            test: LogicalExpression[72,84] operator="&&"
              left: Identifier[72,73] name="b"
              right: BinaryExpression[77,84] operator=">"
                left: UpdateExpression[77,80] operator="--"
                  argument: Identifier[77,78] name="n"
                right: Literal[83,84] value=0 raw="0"
            body: BlockStatement[86,130]
              body: IfStatement[91,126]
                test: Identifier[95,96] name="c"
                consequent: BlockStatement[98,126]
                  body: ExpressionStatement[104,121]
                    expression: CallExpression[104,120]
                      callee: MemberExpression[104,112]
                        object: Identifier[104,107] name="log"
                        property: Identifier[108,112] name="push"
                      arguments: Literal[113,119] value="loop" raw="\"loop\""
        alternate: BlockStatement[139,163]
          body: ExpressionStatement[143,160]
            expression: CallExpression[143,159]
              callee: MemberExpression[143,151]
                object: Identifier[143,146] name="log"
                property: Identifier[147,151] name="push"
              arguments: Literal[152,158] value="else" raw="\"else\""
  body[2]: FunctionDeclaration[166,257]
    id: Identifier[175,181] name="either"
    params[0]: Identifier[182,183] name="a"
    params[1]: Identifier[185,186] name="b"
    body: BlockStatement[188,257]
      body: IfStatement[191,255]
        test: UnaryExpression[195,217] prefix operator="!"
          argument: BinaryExpression[197,216] operator="|"
            left: BinaryExpression[198,204] operator="=="
              left: Identifier[198,199] name="a"
              right: Literal[203,204] value=1 raw="1"
            right: BinaryExpression[209,215] operator="=="
              left: Identifier[209,210] name="b"
              right: Literal[214,215] value=2 raw="2"
        consequent: BlockStatement[219,223]
        alternate: BlockStatement[229,255]
          body: ExpressionStatement[233,252]
            expression: CallExpression[233,251]
              callee: MemberExpression[233,241]
                object: Identifier[233,236] name="log"
                property: Identifier[237,241] name="push"
              arguments: Literal[242,250] value="either" raw="\"either\""
  body[3]: FunctionDeclaration[258,342]
    id: Identifier[267,271] name="both"
    params[0]: Identifier[272,273] name="a"
    params[1]: Identifier[275,276] name="b"
    body: BlockStatement[278,342]
      body: IfStatement[281,340]
        test: UnaryExpression[285,304] prefix operator="!"
          argument: LogicalExpression[287,303] operator="&&"
            left: BinaryExpression[287,293] operator="=="
              left: Identifier[287,288] name="a"
              right: Literal[292,293] value=1 raw="1"
            right: BinaryExpression[297,303] operator="=="
              left: Identifier[297,298] name="b"
              right: Literal[302,303] value=2 raw="2"
        consequent: BlockStatement[306,310]
        alternate: BlockStatement[316,340]
          body: ExpressionStatement[320,337]
            expression: CallExpression[320,336]
              callee: MemberExpression[320,328]
                object: Identifier[320,323] name="log"
                property: Identifier[324,328] name="push"
              arguments: Literal[329,335] value="both" raw="\"both\""
  body[4]: ExpressionStatement[343,359]
    expression: CallExpression[343,358]
      callee: Identifier[343,349] name="looped"
      arguments[0]: Literal[350,351] value=1 raw="1"
      arguments[1]: Literal[353,354] value=1 raw="1"
      arguments[2]: Literal[356,357] value=1 raw="1"
  body[5]: ExpressionStatement[360,376]
    expression: CallExpression[360,375]
      callee: Identifier[360,366] name="looped"
      arguments[0]: Literal[367,368] value=1 raw="1"
      arguments[1]: Literal[370,371] value=1 raw="1"
      arguments[2]: Literal[373,374] value=0 raw="0"
  body[6]: ExpressionStatement[377,393]
    expression: CallExpression[377,392]
      callee: Identifier[377,383] name="looped"
      arguments[0]: Literal[384,385] value=0 raw="0"
      arguments[1]: Literal[387,388] value=1 raw="1"
      arguments[2]: Literal[390,391] value=1 raw="1"
  body[7]: ExpressionStatement[394,407]
    expression: CallExpression[394,406]
      callee: Identifier[394,400] name="either"
      arguments[0]: Literal[401,402] value=1 raw="1"
      arguments[1]: Literal[404,405] value=0 raw="0"
  body[8]: ExpressionStatement[408,421]
    expression: CallExpression[408,420]
      callee: Identifier[408,414] name="either"
      arguments[0]: Literal[415,416] value=0 raw="0"
      arguments[1]: Literal[418,419] value=0 raw="0"
  body[9]: ExpressionStatement[422,433]
    expression: CallExpression[422,432]
      callee: Identifier[422,426] name="both"
      arguments[0]: Literal[427,428] value=1 raw="1"
      arguments[1]: Literal[430,431] value=2 raw="2"
  body[10]: ExpressionStatement[434,445]
    expression: CallExpression[434,444]
      callee: Identifier[434,438] name="both"
      arguments[0]: Literal[439,440] value=1 raw="1"
      arguments[1]: Literal[442,443] value=0 raw="0"
  body[11]: ExpressionStatement[446,470]
    expression: CallExpression[446,469]
      callee: MemberExpression[446,457]
        object: Identifier[446,453] name="console"
        property: Identifier[454,457] name="log"
      arguments: CallExpression[458,468]
        callee: MemberExpression[458,466]
          object: Identifier[458,461] name="log"
          property: Identifier[462,466] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function looped(a, b, c) {
  var n = 2;
  if (a) {
    while (b && n-- > 0) {
      if (c) {
        log.push("loop");
      }
    }
  } else {
    log.push("else");
  }
}
function either(a, b) {
  if (!(a == 1 | b == 2)) {} else {
    log.push("either");
  }
}
function both(a, b) {
  if (!(a == 1 && b == 2)) {} else {
    log.push("both");
  }
}
looped(1, 1, 1);
looped(1, 1, 0);
looped(0, 1, 1);
either(1, 0);
either(0, 0);
both(1, 2);
both(1, 0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function looped(a,b,c){var n=2;if(a){while(b&&n-- >0){if(c){log.push("loop")}}}else{log.push("else")}}function either(a,b){if(!(a==1|b==2)){}else{log.push("either")}}function both(a,b){if(!(a==1&&b==2)){}else{log.push("both")}}looped(1,1,1);looped(1,1,0);looped(0,1,1);either(1,0);either(0,0);both(1,2);both(1,0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function looped(a,b,c){var n=2;if(a)for(;b&&n-- >0;)c&&log.push("loop");else log.push("else")}function either(a,b){a==1|b==2&&log.push("either")}function both(a,b){a==1&&b==2&&log.push("both")}looped(1,1,1),looped(1,1,0),looped(0,1,1),either(1,0),either(0,0),both(1,2),both(1,0),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function looped(a,b,c){var n=2;if(a)for(;b&&n-- >0;)c&&log.push(`loop`);else log.push(`else`)}function either(a,b){a==1|b==2&&log.push(`either`)}function both(a,b){a==1&&b==2&&log.push(`both`)}looped(1,1,1),looped(1,1,0),looped(0,1,1),either(1,0),either(0,0),both(1,2),both(1,0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function looped(a, b, c) {
	var n = 2;
	if (a) {
		while (b && n-- > 0) {
			if (c) {
				log.push("loop");
			}
		}
	} else {
		log.push("else");
	}
}
function either(a, b) {
	if (!((a == 1) | (b == 2))) {
	} else {
		log.push("either");
	}
}
function both(a, b) {
	if (!(a == 1 && b == 2)) {
	} else {
		log.push("both");
	}
}
looped(1, 1, 1);
looped(1, 1, 0);
looped(0, 1, 1);
either(1, 0);
either(0, 0);
both(1, 2);
both(1, 0);
console.log(log.join());

```
