## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] ,[21,22] name[23,28] ,[28,29] name[30,35] )[35,36] {[37,38] var[40,43] name[44,48] =[49,50] name[51,56] .[56,57] name[57,63] ;[63,64] name[66,71] =[72,73] +/-[74,75] name[75,80] ||[81,83] num[84,85] ;[85,86] name[88,93] =[94,95] ([96,97] name[97,102] </>/<=/>=[103,104] num[105,106] ||[107,109] +/-[110,111] num[111,112] )[112,113] *[114,115] name[116,120] .[120,121] name[121,126] ([126,127] name[127,131] .[131,132] name[132,135] ([135,136] name[136,141] )[141,142] )[142,143] ;[143,144] if[146,148] ([149,150] name[150,155] </>/<=/>=[156,157] num[158,159] )[159,160] {[161,162] name[165,170] _=[171,173] name[174,178] ;[178,179] if[182,184] ([185,186] name[186,191] </>/<=/>=[192,193] num[194,195] )[195,196] name[197,202] =[203,204] num[205,206] ;[206,207] }[209,210] for[212,215] ([216,217] ;[217,218] name[219,224] </>/<=/>=[225,226] name[227,231] ;[231,232] ++/--[233,235] name[235,240] )[240,241] {[242,243] if[246,248] ([249,250] name[250,255] in[256,258] name[259,264] &&[265,267] name[268,273] [[273,274] name[274,279] ][279,280] ==/!=/===/!==[281,284] name[285,290] )[290,291] return[292,298] name[299,304] ;[304,305] }[307,308] return[310,316] +/-[317,318] num[318,319] ;[319,320] }[321,322] for[323,326] ([327,328] const[328,333] name[334,339] name[340,342] [[343,344] name[344,353] ,[353,354] name[355,358] ,[358,359] num[360,361] ,[361,362] +/-[363,364] num[364,365] ,[365,366] +/-[367,368] num[368,369] ,[369,370] num[371,373] ,[373,374] num[375,378] ,[378,379] {[380,381] name[382,389] ([389,390] )[390,391] {[392,393] name[394,401] .[401,402] name[402,405] ([405,406] string[406,414|407,413]="coerce" )[414,415] ;[415,416] return[417,423] +/-[424,425] num[425,426] ;[426,427] }[428,429] }[430,431] ][431,432] )[432,433] {[434,435] name[437,444] .[444,445] name[445,448] ([448,449] name[449,455] ([455,456] [[456,457] num[457,458] ,[458,459] num[460,461] ,[461,462] num[463,464] ][464,465] ,[465,466] num[467,468] ,[468,469] name[470,475] )[475,476] )[476,477] ;[477,478] }[479,480] function[481,489] name[490,497] ([497,498] name[498,499] ,[499,500] name[501,502] )[502,503] {[504,505] name[507,508] _=[509,511] name[512,513] ;[513,514] if[516,518] ([519,520] name[520,521] </>/<=/>=[522,523] num[524,525] )[525,526] name[527,528] =[529,530] num[531,532] ;[532,533] return[535,541] name[542,543] ;[543,544] }[545,546] name[547,554] .[554,555] name[555,558] ([558,559] name[559,566] ([566,567] +/-[567,568] num[568,569] ,[569,570] num[571,572] )[572,573] ,[573,574] name[575,582] ([582,583] num[583,584] ,[584,585] num[586,587] )[587,588] )[588,589] ;[589,590] end=591
```

## parses: tree

```
Program[0,591] sourceType="module"
  body[0]: FunctionDeclaration[0,322]
    id: Identifier[9,15] name="search"
    params[0]: Identifier[16,21] name="array"
    params[1]: Identifier[23,28] name="value"
    params[2]: Identifier[30,35] name="start"
    body: BlockStatement[37,322]
      body[0]: VariableDeclaration[40,64] kind="var"
        declarations: VariableDeclarator[44,63]
          id: Identifier[44,48] name="size"
          init: MemberExpression[51,63]
            object: Identifier[51,56] name="array"
            property: Identifier[57,63] name="length"
      body[1]: ExpressionStatement[66,86]
        expression: AssignmentExpression[66,85] operator="="
          left: Identifier[66,71] name="start"
          right: LogicalExpression[74,85] operator="||"
            left: UnaryExpression[74,80] prefix operator="+"
              argument: Identifier[75,80] name="start"
            right: Literal[84,85] value=0 raw="0"
      body[2]: ExpressionStatement[88,144]
        expression: AssignmentExpression[88,143] operator="="
          left: Identifier[88,93] name="start"
          right: BinaryExpression[96,143] operator="*"
            left: LogicalExpression[97,112] operator="||"
              left: BinaryExpression[97,106] operator=">"
                left: Identifier[97,102] name="start"
                right: Literal[105,106] value=0 raw="0"
              right: UnaryExpression[110,112] prefix operator="-"
                argument: Literal[111,112] value=1 raw="1"
            right: CallExpression[116,143]
              callee: MemberExpression[116,126]
                object: Identifier[116,120] name="Math"
                property: Identifier[121,126] name="floor"
              arguments: CallExpression[127,142]
                callee: MemberExpression[127,135]
                  object: Identifier[127,131] name="Math"
                  property: Identifier[132,135] name="abs"
                arguments: Identifier[136,141] name="start"
      body[3]: IfStatement[146,210]
        test: BinaryExpression[150,159] operator="<"
          left: Identifier[150,155] name="start"
          right: Literal[158,159] value=0 raw="0"
        consequent: BlockStatement[161,210]
          body[0]: ExpressionStatement[165,179]
            expression: AssignmentExpression[165,178] operator="+="
              left: Identifier[165,170] name="start"
              right: Identifier[174,178] name="size"
          body[1]: IfStatement[182,207]
            test: BinaryExpression[186,195] operator="<"
              left: Identifier[186,191] name="start"
              right: Literal[194,195] value=0 raw="0"
            consequent: ExpressionStatement[197,207]
              expression: AssignmentExpression[197,206] operator="="
                left: Identifier[197,202] name="start"
                right: Literal[205,206] value=0 raw="0"
      body[4]: ForStatement[212,308]
        test: BinaryExpression[219,231] operator="<"
          left: Identifier[219,224] name="start"
          right: Identifier[227,231] name="size"
        update: UpdateExpression[233,240] prefix operator="++"
          argument: Identifier[235,240] name="start"
        body: BlockStatement[242,308]
          body: IfStatement[246,305]
            test: LogicalExpression[250,290] operator="&&"
              left: BinaryExpression[250,264] operator="in"
                left: Identifier[250,255] name="start"
                right: Identifier[259,264] name="array"
              right: BinaryExpression[268,290] operator="==="
                left: MemberExpression[268,280] computed
                  object: Identifier[268,273] name="array"
                  property: Identifier[274,279] name="start"
                right: Identifier[285,290] name="value"
            consequent: ReturnStatement[292,305]
              argument: Identifier[299,304] name="start"
      body[5]: ReturnStatement[310,320]
        argument: UnaryExpression[317,319] prefix operator="-"
          argument: Literal[318,319] value=1 raw="1"
  body[1]: ForOfStatement[323,480]
    left: VariableDeclaration[328,339] kind="const"
      declarations: VariableDeclarator[334,339]
        id: Identifier[334,339] name="start"
    right: ArrayExpression[343,432]
      elements[0]: Identifier[344,353] name="undefined"
      elements[1]: Identifier[355,358] name="NaN"
      elements[2]: Literal[360,361] value=1 raw="1"
      elements[3]: UnaryExpression[363,365] prefix operator="-"
        argument: Literal[364,365] value=1 raw="1"
      elements[4]: UnaryExpression[367,369] prefix operator="-"
        argument: Literal[368,369] value=8 raw="8"
      elements[5]: Literal[371,373] value=20 raw="20"
      elements[6]: Literal[375,378] value=1.2 raw="1.2"
      elements[7]: ObjectExpression[380,431]
        properties: Property[382,429] method kind="init"
          key: Identifier[382,389] name="valueOf"
          value: FunctionExpression[389,429]
            body: BlockStatement[392,429]
              body[0]: ExpressionStatement[394,416]
                expression: CallExpression[394,415]
                  callee: MemberExpression[394,405]
                    object: Identifier[394,401] name="console"
                    property: Identifier[402,405] name="log"
                  arguments: Literal[406,414] value="coerce" raw="\"coerce\""
              body[1]: ReturnStatement[417,427]
                argument: UnaryExpression[424,426] prefix operator="-"
                  argument: Literal[425,426] value=2 raw="2"
    body: BlockStatement[434,480]
      body: ExpressionStatement[437,478]
        expression: CallExpression[437,477]
          callee: MemberExpression[437,448]
            object: Identifier[437,444] name="console"
            property: Identifier[445,448] name="log"
          arguments: CallExpression[449,476]
            callee: Identifier[449,455] name="search"
            arguments[0]: ArrayExpression[456,465]
              elements[0]: Literal[457,458] value=1 raw="1"
              elements[1]: Literal[460,461] value=2 raw="2"
              elements[2]: Literal[463,464] value=3 raw="3"
            arguments[1]: Literal[467,468] value=2 raw="2"
            arguments[2]: Identifier[470,475] name="start"
  body[2]: FunctionDeclaration[481,546]
    id: Identifier[490,497] name="changed"
    params[0]: Identifier[498,499] name="x"
    params[1]: Identifier[501,502] name="n"
    body: BlockStatement[504,546]
      body[0]: ExpressionStatement[507,514]
        expression: AssignmentExpression[507,513] operator="+="
          left: Identifier[507,508] name="x"
          right: Identifier[512,513] name="n"
      body[1]: IfStatement[516,533]
        test: BinaryExpression[520,525] operator="<"
          left: Identifier[520,521] name="x"
          right: Literal[524,525] value=0 raw="0"
        consequent: ExpressionStatement[527,533]
          expression: AssignmentExpression[527,532] operator="="
            left: Identifier[527,528] name="x"
            right: Literal[531,532] value=1 raw="1"
      body[2]: ReturnStatement[535,544]
        argument: Identifier[542,543] name="x"
  body[3]: ExpressionStatement[547,590]
    expression: CallExpression[547,589]
      callee: MemberExpression[547,558]
        object: Identifier[547,554] name="console"
        property: Identifier[555,558] name="log"
      arguments[0]: CallExpression[559,573]
        callee: Identifier[559,566] name="changed"
        arguments[0]: UnaryExpression[567,569] prefix operator="-"
          argument: Literal[568,569] value=4 raw="4"
        arguments[1]: Literal[571,572] value=2 raw="2"
      arguments[1]: CallExpression[575,588]
        callee: Identifier[575,582] name="changed"
        arguments[0]: Literal[583,584] value=1 raw="1"
        arguments[1]: Literal[586,587] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function search(array, value, start) {
  var size = array.length;
  start = +start || 0;
  start = (start > 0 || -1) * Math.floor(Math.abs(start));
  if (start < 0) {
    start += size;
    if (start < 0) start = 0;
  }
  for (;start < size; ++start) {
    if (start in array && array[start] === value) return start;
  }
  return -1;
}
for (
  const start of [
    undefined,
    NaN,
    1,
    -1,
    -8,
    20,
    1.2,
    {
      valueOf() {
        console.log("coerce");
        return -2;
      },
    }
  ]
) {
  console.log(search([1, 2, 3], 2, start));
}
function changed(x, n) {
  x += n;
  if (x < 0) x = 1;
  return x;
}
console.log(changed(-4, 2), changed(1, 2));
```

## prints {"mode":"minify"}: code

```
function search(array,value,start){var size=array.length;start=+start||0;start=(start>0||-1)*Math.floor(Math.abs(start));if(start<0){start+=size;if(start<0)start=0}for(;start<size;++start){if(start in array&&array[start]===value)return start}return-1}for(const start of[undefined,NaN,1,-1,-8,20,1.2,{valueOf(){console.log("coerce");return-2}}]){console.log(search([1,2,3],2,start))}function changed(x,n){x+=n;if(x<0)x=1;return x}console.log(changed(-4,2),changed(1,2));
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function search(array,value,start){var size=array.length;for((start=((start=+start||0)>0||-1)*Math.floor(Math.abs(start)))<0&&(start+=size)<0&&(start=0);start<size;++start)if(start in array&&array[start]===value)return start;return-1}for(let start of[void 0,NaN,1,-1,-8,20,1.2,{valueOf:()=>(console.log("coerce"),-2)}])console.log(search([1,2,3],2,start));function changed(x,n){x+=n;if(x<0)x=1;return x}console.log(changed(-4,2),changed(1,2));
```

## prints {"mode":"copy"}: code

```
function search(array, value, start) {
	var size = array.length;
	start = +start || 0;
	start = (start > 0 || -1) * Math.floor(Math.abs(start));
	if (start < 0) {
		start += size;
		if (start < 0) start = 0;
	}
	for (; start < size; ++start) {
		if (start in array && array[start] === value) return start;
	}
	return -1;
}
for (const start of [undefined, NaN, 1, -1, -8, 20, 1.2, { valueOf() { console.log("coerce"); return -2; } }]) {
	console.log(search([1, 2, 3], 2, start));
}
function changed(x, n) {
	x += n;
	if (x < 0) x = 1;
	return x;
}
console.log(changed(-4, 2), changed(1, 2));

```
