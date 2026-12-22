## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] ,[14,15] name[16,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] name[34,35] |[36,37] name[38,39] <</>>/>>>[40,42] num[43,45] |[46,47] num[48,49] ,[49,50] ([51,52] name[52,53] |[54,55] name[56,57] <</>>/>>>[58,61] num[62,63] )[63,64] |[65,66] num[67,68] ,[68,69] ([70,71] name[71,72] |[73,74] num[75,76] )[76,77] |[78,79] num[80,81] )[81,82] ;[82,83] name[85,92] .[92,93] name[93,96] ([96,97] ([97,98] name[98,99] |[100,101] name[102,103] <</>>/>>>[104,106] num[107,108] )[108,109] ^[110,111] num[112,113] ,[113,114] ([115,116] name[116,117] |[118,119] name[120,121] <</>>/>>>[122,124] num[125,126] |[127,128] num[129,130] )[130,131] &[132,133] num[134,135] )[135,136] ;[136,137] try[139,142] {[143,144] name[147,154] .[154,155] name[155,158] ([158,159] name[159,160] |[161,162] name[163,164] |[165,166] num[167,168] )[168,169] ;[169,170] }[172,173] catch[174,179] ([180,181] name[181,186] )[186,187] {[188,189] name[192,199] .[199,200] name[200,203] ([203,204] name[204,209] .[209,210] name[210,214] )[214,215] ;[215,216] }[218,219] }[220,221] for[222,225] ([226,227] const[227,232] [[233,234] name[234,235] ,[235,236] name[237,238] ][238,239] name[240,242] [[243,244] [[244,245] num[245,246] ,[246,247] num[248,249] ][249,250] ,[250,251] [[252,253] +/-[253,254] num[254,255] ,[255,256] num[257,264] ][264,265] ,[265,266] [[267,268] num[268,271] ,[271,272] +/-[273,274] num[274,277] ][277,278] ,[278,279] [[280,281] num[281,283]=1n ,[283,284] num[285,287]=2n ][287,288] ][288,289] )[289,290] {[291,292] try[294,297] {[298,299] name[302,305] ([305,306] name[306,307] ,[307,308] name[309,310] )[310,311] ;[311,312] }[314,315] catch[316,321] ([322,323] name[323,328] )[328,329] {[330,331] name[334,341] .[341,342] name[342,345] ([345,346] name[346,351] .[351,352] name[352,356] )[356,357] ;[357,358] }[360,361] }[362,363] end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
  body[0]: FunctionDeclaration[0,221]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,14] name="a"
    params[1]: Identifier[16,17] name="b"
    body: BlockStatement[19,221]
      body[0]: ExpressionStatement[22,83]
        expression: CallExpression[22,82]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments[0]: BinaryExpression[34,49] operator="|"
            left: BinaryExpression[34,45] operator="|"
              left: Identifier[34,35] name="a"
              right: BinaryExpression[38,45] operator="<<"
                left: Identifier[38,39] name="b"
                right: Literal[43,45] value=16 raw="16"
            right: Literal[48,49] value=0 raw="0"
          arguments[1]: BinaryExpression[51,68] operator="|"
            left: BinaryExpression[52,63] operator="|"
              left: Identifier[52,53] name="a"
              right: BinaryExpression[56,63] operator=">>>"
                left: Identifier[56,57] name="b"
                right: Literal[62,63] value=1 raw="1"
            right: Literal[67,68] value=0 raw="0"
          arguments[2]: BinaryExpression[70,81] operator="|"
            left: BinaryExpression[71,76] operator="|"
              left: Identifier[71,72] name="a"
              right: Literal[75,76] value=1 raw="1"
            right: Literal[80,81] value=0 raw="0"
      body[1]: ExpressionStatement[85,137]
        expression: CallExpression[85,136]
          callee: MemberExpression[85,96]
            object: Identifier[85,92] name="console"
            property: Identifier[93,96] name="log"
          arguments[0]: BinaryExpression[97,113] operator="^"
            left: BinaryExpression[98,108] operator="|"
              left: Identifier[98,99] name="a"
              right: BinaryExpression[102,108] operator="<<"
                left: Identifier[102,103] name="b"
                right: Literal[107,108] value=1 raw="1"
            right: Literal[112,113] value=0 raw="0"
          arguments[1]: BinaryExpression[115,135] operator="&"
            left: BinaryExpression[116,130] operator="|"
              left: BinaryExpression[116,126] operator="|"
                left: Identifier[116,117] name="a"
                right: BinaryExpression[120,126] operator="<<"
                  left: Identifier[120,121] name="b"
                  right: Literal[125,126] value=1 raw="1"
              right: Literal[129,130] value=0 raw="0"
            right: Literal[134,135] value=3 raw="3"
      body[2]: TryStatement[139,219]
        block: BlockStatement[143,173]
          body: ExpressionStatement[147,170]
            expression: CallExpression[147,169]
              callee: MemberExpression[147,158]
                object: Identifier[147,154] name="console"
                property: Identifier[155,158] name="log"
              arguments: BinaryExpression[159,168] operator="|"
                left: BinaryExpression[159,164] operator="|"
                  left: Identifier[159,160] name="a"
                  right: Identifier[163,164] name="b"
                right: Literal[167,168] value=0 raw="0"
        handler: CatchClause[174,219]
          param: Identifier[181,186] name="error"
          body: BlockStatement[188,219]
            body: ExpressionStatement[192,216]
              expression: CallExpression[192,215]
                callee: MemberExpression[192,203]
                  object: Identifier[192,199] name="console"
                  property: Identifier[200,203] name="log"
                arguments: MemberExpression[204,214]
                  object: Identifier[204,209] name="error"
                  property: Identifier[210,214] name="name"
  body[1]: ForOfStatement[222,363]
    left: VariableDeclaration[227,239] kind="const"
      declarations: VariableDeclarator[233,239]
        id: ArrayPattern[233,239]
          elements[0]: Identifier[234,235] name="a"
          elements[1]: Identifier[237,238] name="b"
    right: ArrayExpression[243,289]
      elements[0]: ArrayExpression[244,250]
        elements[0]: Literal[245,246] value=5 raw="5"
        elements[1]: Literal[248,249] value=3 raw="3"
      elements[1]: ArrayExpression[252,265]
        elements[0]: UnaryExpression[253,255] prefix operator="-"
          argument: Literal[254,255] value=1 raw="1"
        elements[1]: Literal[257,264] value=1048576 raw="1048576"
      elements[2]: ArrayExpression[267,278]
        elements[0]: Literal[268,271] value=2.5 raw="2.5"
        elements[1]: UnaryExpression[273,277] prefix operator="-"
          argument: Literal[274,277] value=0.5 raw="0.5"
      elements[3]: ArrayExpression[280,288]
        elements[0]: Literal[281,283] value=1n raw="1n"
        elements[1]: Literal[285,287] value=2n raw="2n"
    body: BlockStatement[291,363]
      body: TryStatement[294,361]
        block: BlockStatement[298,315]
          body: ExpressionStatement[302,312]
            expression: CallExpression[302,311]
              callee: Identifier[302,305] name="run"
              arguments[0]: Identifier[306,307] name="a"
              arguments[1]: Identifier[309,310] name="b"
        handler: CatchClause[316,361]
          param: Identifier[323,328] name="error"
          body: BlockStatement[330,361]
            body: ExpressionStatement[334,358]
              expression: CallExpression[334,357]
                callee: MemberExpression[334,345]
                  object: Identifier[334,341] name="console"
                  property: Identifier[342,345] name="log"
                arguments: MemberExpression[346,356]
                  object: Identifier[346,351] name="error"
                  property: Identifier[352,356] name="name"
```

## prints {"mode":"beautify"}: code

```
function run(a, b) {
  console.log(a | b << 16 | 0, a | b >>> 1 | 0, a | 1 | 0);
  console.log((a | b << 1) ^ 0, (a | b << 1 | 0) & 3);
  try {
    console.log(a | b | 0);
  } catch (error) {
    console.log(error.name);
  }
}
for (const [a, b] of [[5, 3], [-1, 1048576], [2.5, -.5], [1n, 2n]]) {
  try {
    run(a, b);
  } catch (error) {
    console.log(error.name);
  }
}
```

## prints {"mode":"minify"}: code

```
function run(a,b){console.log(a|b<<16|0,a|b>>>1|0,a|1|0);console.log((a|b<<1)^0,(a|b<<1|0)&3);try{console.log(a|b|0)}catch(error){console.log(error.name)}}for(const[a,b]of[[5,3],[-1,1048576],[2.5,-.5],[1n,2n]]){try{run(a,b)}catch(error){console.log(error.name)}}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function run(o,r){console.log(o|r<<16,o|r>>>1,o|1),console.log(o|r<<1,(o|r<<1|0)&3);try{console.log(o|r|0)}catch(o){console.log(o.name)}}for(let[o,r]of[[5,3],[-1,1048576],[2.5,-.5],[1n,2n]])try{run(o,r)}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
function run(a, b) {
	console.log(a | b << 16 | 0, (a | b >>> 1) | 0, (a | 1) | 0);
	console.log((a | b << 1) ^ 0, (a | b << 1 | 0) & 3);
	try {
		console.log(a | b | 0);
	} catch (error) {
		console.log(error.name);
	}
}
for (const [a, b] of [[5, 3], [-1, 1048576], [2.5, -0.5], [1n, 2n]]) {
	try {
		run(a, b);
	} catch (error) {
		console.log(error.name);
	}
}

```
