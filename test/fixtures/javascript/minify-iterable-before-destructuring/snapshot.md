## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[18,21] name[22,25] =[26,27] num[28,29] ;[29,30] name[32,35] name[36,41] =[42,43] name[44,52] .[52,53] name[53,58] ;[58,59] for[61,64] ([65,66] name[66,69] [[70,71] name[71,75] ,[75,76] name[77,82] ][82,83] name[84,86] name[87,92] )[92,93] name[94,97] _=[98,100] name[101,105] +/-[106,107] name[108,113] ;[113,114] return[116,122] name[123,126] ;[126,127] }[128,129] function[130,138] name[139,147] ([147,148] )[148,149] {[150,151] name[153,156] name[157,160] =[161,162] num[163,164] ;[164,165] name[167,170] name[171,176] =[177,178] name[179,187] .[187,188] name[188,193] ;[193,194] for[196,199] ([200,201] name[201,204] [[205,206] name[206,214] ,[214,215] name[216,221] ][221,222] name[223,225] name[226,231] )[231,232] name[233,236] _=[237,239] name[240,248] +/-[249,250] name[251,256] ;[256,257] return[259,265] name[266,269] ;[269,270] }[271,272] name[273,283] .[283,284] name[284,292] =[293,294] {[295,296] name[298,301] name[302,307] ([307,308] )[308,309] {[310,311] name[314,321] .[321,322] name[322,325] ([325,326] string[326,332|327,331]="read" )[332,333] ;[333,334] return[337,343] [[344,345] [[345,346] num[346,347] ,[347,348] num[349,350] ][350,351] ,[351,352] [[353,354] num[354,355] ,[355,356] num[357,358] ][358,359] ][359,360] ;[360,361] }[363,364] }[365,366] ;[366,367] name[368,375] .[375,376] name[376,379] ([379,380] name[380,383] ([383,384] )[384,385] ,[385,386] name[387,395] ([395,396] )[396,397] )[397,398] ;[398,399] name[400,407] .[407,408] name[408,411] ([411,412] name[412,415] ([415,416] )[416,417] ,[417,418] name[419,427] ([427,428] )[428,429] )[429,430] ;[430,431] end=432
```

## parses: tree

```
Program[0,432] sourceType="module"
  body[0]: FunctionDeclaration[0,129]
    id: Identifier[9,12] name="sum"
    body: BlockStatement[15,129]
      body[0]: VariableDeclaration[18,30] kind="let"
        declarations: VariableDeclarator[22,29]
          id: Identifier[22,25] name="sum"
          init: Literal[28,29] value=0 raw="0"
      body[1]: VariableDeclaration[32,59] kind="let"
        declarations: VariableDeclarator[36,58]
          id: Identifier[36,41] name="pairs"
          init: MemberExpression[44,58]
            object: Identifier[44,52] name="fixtures"
            property: Identifier[53,58] name="pairs"
      body[2]: ForOfStatement[61,114]
        left: VariableDeclaration[66,83] kind="let"
          declarations: VariableDeclarator[70,83]
            id: ArrayPattern[70,83]
              elements[0]: Identifier[71,75] name="left"
              elements[1]: Identifier[77,82] name="right"
        right: Identifier[87,92] name="pairs"
        body: ExpressionStatement[94,114]
          expression: AssignmentExpression[94,113] operator="+="
            left: Identifier[94,97] name="sum"
            right: BinaryExpression[101,113] operator="+"
              left: Identifier[101,105] name="left"
              right: Identifier[108,113] name="right"
      body[3]: ReturnStatement[116,127]
        argument: Identifier[123,126] name="sum"
  body[1]: FunctionDeclaration[130,272]
    id: Identifier[139,147] name="shadowed"
    body: BlockStatement[150,272]
      body[0]: VariableDeclaration[153,165] kind="let"
        declarations: VariableDeclarator[157,164]
          id: Identifier[157,160] name="sum"
          init: Literal[163,164] value=0 raw="0"
      body[1]: VariableDeclaration[167,194] kind="let"
        declarations: VariableDeclarator[171,193]
          id: Identifier[171,176] name="pairs"
          init: MemberExpression[179,193]
            object: Identifier[179,187] name="fixtures"
            property: Identifier[188,193] name="pairs"
      body[2]: ForOfStatement[196,257]
        left: VariableDeclaration[201,222] kind="let"
          declarations: VariableDeclarator[205,222]
            id: ArrayPattern[205,222]
              elements[0]: Identifier[206,214] name="fixtures"
              elements[1]: Identifier[216,221] name="right"
        right: Identifier[226,231] name="pairs"
        body: ExpressionStatement[233,257]
          expression: AssignmentExpression[233,256] operator="+="
            left: Identifier[233,236] name="sum"
            right: BinaryExpression[240,256] operator="+"
              left: Identifier[240,248] name="fixtures"
              right: Identifier[251,256] name="right"
      body[3]: ReturnStatement[259,270]
        argument: Identifier[266,269] name="sum"
  body[2]: ExpressionStatement[273,367]
    expression: AssignmentExpression[273,366] operator="="
      left: MemberExpression[273,292]
        object: Identifier[273,283] name="globalThis"
        property: Identifier[284,292] name="fixtures"
      right: ObjectExpression[295,366]
        properties: Property[298,364] kind="get"
          key: Identifier[302,307] name="pairs"
          value: FunctionExpression[307,364]
            body: BlockStatement[310,364]
              body[0]: ExpressionStatement[314,334]
                expression: CallExpression[314,333]
                  callee: MemberExpression[314,325]
                    object: Identifier[314,321] name="console"
                    property: Identifier[322,325] name="log"
                  arguments: Literal[326,332] value="read" raw="\"read\""
              body[1]: ReturnStatement[337,361]
                argument: ArrayExpression[344,360]
                  elements[0]: ArrayExpression[345,351]
                    elements[0]: Literal[346,347] value=1 raw="1"
                    elements[1]: Literal[349,350] value=2 raw="2"
                  elements[1]: ArrayExpression[353,359]
                    elements[0]: Literal[354,355] value=3 raw="3"
                    elements[1]: Literal[357,358] value=4 raw="4"
  body[3]: ExpressionStatement[368,399]
    expression: CallExpression[368,398]
      callee: MemberExpression[368,379]
        object: Identifier[368,375] name="console"
        property: Identifier[376,379] name="log"
      arguments[0]: CallExpression[380,385]
        callee: Identifier[380,383] name="sum"
      arguments[1]: CallExpression[387,397]
        callee: Identifier[387,395] name="shadowed"
  body[4]: ExpressionStatement[400,431]
    expression: CallExpression[400,430]
      callee: MemberExpression[400,411]
        object: Identifier[400,407] name="console"
        property: Identifier[408,411] name="log"
      arguments[0]: CallExpression[412,417]
        callee: Identifier[412,415] name="sum"
      arguments[1]: CallExpression[419,429]
        callee: Identifier[419,427] name="shadowed"
```

## prints {"mode":"beautify"}: code

```
function sum() {
  let sum = 0;
  let pairs = fixtures.pairs;
  for (let [left, right] of pairs) sum += left + right;
  return sum;
}
function shadowed() {
  let sum = 0;
  let pairs = fixtures.pairs;
  for (let [fixtures, right] of pairs) sum += fixtures + right;
  return sum;
}
globalThis.fixtures =
  {
    get pairs() {
      console.log("read");
      return [[1, 2], [3, 4]];
    }
  };
console.log(sum(), shadowed());
console.log(sum(), shadowed());
```

## prints {"mode":"minify"}: code

```
function sum(){let sum=0;let pairs=fixtures.pairs;for(let[left,right]of pairs)sum+=left+right;return sum}function shadowed(){let sum=0;let pairs=fixtures.pairs;for(let[fixtures,right]of pairs)sum+=fixtures+right;return sum}globalThis.fixtures={get pairs(){console.log("read");return[[1,2],[3,4]]}};console.log(sum(),shadowed());console.log(sum(),shadowed());
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function sum(){let sum=0;for(let[left,right]of fixtures.pairs)sum+=left+right;return sum}function shadowed(){let sum=0,pairs=fixtures.pairs;for(let[fixtures,right]of pairs)sum+=fixtures+right;return sum}globalThis.fixtures={get pairs(){console.log("read");return[[1,2],[3,4]]}},console.log(sum(),shadowed()),console.log(sum(),shadowed());
```

## prints {"mode":"copy"}: code

```
function sum() {
	let sum = 0;
	let pairs = fixtures.pairs;
	for (let [left, right] of pairs) sum += left + right;
	return sum;
}
function shadowed() {
	let sum = 0;
	let pairs = fixtures.pairs;
	for (let [fixtures, right] of pairs) sum += fixtures + right;
	return sum;
}
globalThis.fixtures = {
	get pairs() {
		console.log("read");
		return [[1, 2], [3, 4]];
	}
};
console.log(sum(), shadowed());
console.log(sum(), shadowed());

```
