## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] return[20,26] {[27,28] name[29,34] :[34,35] name[36,37] ,[37,38] name[39,45] :[45,46] name[47,48] +/-[49,50] num[51,52] }[53,54] ;[54,55] }[56,57] function[58,66] name[67,72] ([72,73] )[73,74] {[75,76] var[78,81] name[82,83] =[84,85] name[86,90] ([90,91] num[91,92] )[92,93] ,[93,94] name[97,102] =[103,104] name[105,106] .[106,107] name[107,112] ,[112,113] name[116,122] =[123,124] name[125,126] .[126,127] name[127,133] ;[133,134] return[136,142] name[143,148] +/-[149,150] name[151,157] ;[157,158] }[159,160] function[161,169] name[170,175] ([175,176] )[176,177] {[178,179] var[181,184] name[185,197] =[198,199] name[200,204] ([204,205] num[205,206] )[206,207] ,[207,208] name[211,212] =[213,214] name[215,227] .[227,228] name[228,233] ,[233,234] name[237,238] =[239,240] name[241,253] .[253,254] name[254,260] ;[260,261] var[263,266] name[267,279] =[280,281] name[282,286] ([286,287] num[287,288] )[288,289] ,[289,290] name[293,294] =[295,296] name[297,309] .[309,310] name[310,315] ,[315,316] name[319,320] =[321,322] name[323,335] .[335,336] name[336,342] ;[342,343] return[345,351] [[352,353] name[353,354] ,[354,355] name[356,357] ,[357,358] name[359,360] ,[360,361] name[362,363] ][363,364] ;[364,365] }[366,367] function[368,376] name[377,386] ([386,387] )[387,388] {[389,390] var[392,395] name[396,411] =[412,413] name[414,418] ([418,419] num[419,420] )[420,421] ,[421,422] name[425,426] =[427,428] name[429,444] .[444,445] name[445,450] ,[450,451] name[454,455] =[456,457] name[458,473] .[473,474] name[474,480] ;[480,481] return[483,489] name[490,491] +/-[492,493] name[494,495] +/-[496,497] name[498,502] ([502,503] string[503,526|504,525]="temporaryResult.first" )[526,527] ;[527,528] }[529,530] name[531,538] .[538,539] name[539,542] ([542,543] name[543,548] ([548,549] )[549,550] ,[550,551] name[552,557] ([557,558] )[558,559] ,[559,560] name[561,570] ([570,571] )[571,572] )[572,573] ;[573,574] end=575
```

## parses: tree

```
Program[0,575] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,13] name="load"
    params: Identifier[14,15] name="n"
    body: BlockStatement[17,57]
      body: ReturnStatement[20,55]
        argument: ObjectExpression[27,54]
          properties[0]: Property[29,37] kind="init"
            key: Identifier[29,34] name="first"
            value: Identifier[36,37] name="n"
          properties[1]: Property[39,52] kind="init"
            key: Identifier[39,45] name="second"
            value: BinaryExpression[47,52] operator="+"
              left: Identifier[47,48] name="n"
              right: Literal[51,52] value=1 raw="1"
  body[1]: FunctionDeclaration[58,160]
    id: Identifier[67,72] name="short"
    body: BlockStatement[75,160]
      body[0]: VariableDeclaration[78,134] kind="var"
        declarations[0]: VariableDeclarator[82,93]
          id: Identifier[82,83] name="r"
          init: CallExpression[86,93]
            callee: Identifier[86,90] name="load"
            arguments: Literal[91,92] value=1 raw="1"
        declarations[1]: VariableDeclarator[97,112]
          id: Identifier[97,102] name="first"
          init: MemberExpression[105,112]
            object: Identifier[105,106] name="r"
            property: Identifier[107,112] name="first"
        declarations[2]: VariableDeclarator[116,133]
          id: Identifier[116,122] name="second"
          init: MemberExpression[125,133]
            object: Identifier[125,126] name="r"
            property: Identifier[127,133] name="second"
      body[1]: ReturnStatement[136,158]
        argument: BinaryExpression[143,157] operator="+"
          left: Identifier[143,148] name="first"
          right: Identifier[151,157] name="second"
  body[2]: FunctionDeclaration[161,367]
    id: Identifier[170,175] name="twice"
    body: BlockStatement[178,367]
      body[0]: VariableDeclaration[181,261] kind="var"
        declarations[0]: VariableDeclarator[185,207]
          id: Identifier[185,197] name="temporaryOne"
          init: CallExpression[200,207]
            callee: Identifier[200,204] name="load"
            arguments: Literal[205,206] value=1 raw="1"
        declarations[1]: VariableDeclarator[211,233]
          id: Identifier[211,212] name="a"
          init: MemberExpression[215,233]
            object: Identifier[215,227] name="temporaryOne"
            property: Identifier[228,233] name="first"
        declarations[2]: VariableDeclarator[237,260]
          id: Identifier[237,238] name="b"
          init: MemberExpression[241,260]
            object: Identifier[241,253] name="temporaryOne"
            property: Identifier[254,260] name="second"
      body[1]: VariableDeclaration[263,343] kind="var"
        declarations[0]: VariableDeclarator[267,289]
          id: Identifier[267,279] name="temporaryTwo"
          init: CallExpression[282,289]
            callee: Identifier[282,286] name="load"
            arguments: Literal[287,288] value=5 raw="5"
        declarations[1]: VariableDeclarator[293,315]
          id: Identifier[293,294] name="c"
          init: MemberExpression[297,315]
            object: Identifier[297,309] name="temporaryTwo"
            property: Identifier[310,315] name="first"
        declarations[2]: VariableDeclarator[319,342]
          id: Identifier[319,320] name="d"
          init: MemberExpression[323,342]
            object: Identifier[323,335] name="temporaryTwo"
            property: Identifier[336,342] name="second"
      body[2]: ReturnStatement[345,365]
        argument: ArrayExpression[352,364]
          elements[0]: Identifier[353,354] name="a"
          elements[1]: Identifier[356,357] name="b"
          elements[2]: Identifier[359,360] name="c"
          elements[3]: Identifier[362,363] name="d"
  body[3]: FunctionDeclaration[368,530]
    id: Identifier[377,386] name="evaluated"
    body: BlockStatement[389,530]
      body[0]: VariableDeclaration[392,481] kind="var"
        declarations[0]: VariableDeclarator[396,421]
          id: Identifier[396,411] name="temporaryResult"
          init: CallExpression[414,421]
            callee: Identifier[414,418] name="load"
            arguments: Literal[419,420] value=1 raw="1"
        declarations[1]: VariableDeclarator[425,450]
          id: Identifier[425,426] name="a"
          init: MemberExpression[429,450]
            object: Identifier[429,444] name="temporaryResult"
            property: Identifier[445,450] name="first"
        declarations[2]: VariableDeclarator[454,480]
          id: Identifier[454,455] name="b"
          init: MemberExpression[458,480]
            object: Identifier[458,473] name="temporaryResult"
            property: Identifier[474,480] name="second"
      body[1]: ReturnStatement[483,528]
        argument: BinaryExpression[490,527] operator="+"
          left: BinaryExpression[490,495] operator="+"
            left: Identifier[490,491] name="a"
            right: Identifier[494,495] name="b"
          right: CallExpression[498,527]
            callee: Identifier[498,502] name="eval"
            arguments: Literal[503,526] value="temporaryResult.first" raw="\"temporaryResult.first\""
  body[4]: ExpressionStatement[531,574]
    expression: CallExpression[531,573]
      callee: MemberExpression[531,542]
        object: Identifier[531,538] name="console"
        property: Identifier[539,542] name="log"
      arguments[0]: CallExpression[543,550]
        callee: Identifier[543,548] name="short"
      arguments[1]: CallExpression[552,559]
        callee: Identifier[552,557] name="twice"
      arguments[2]: CallExpression[561,572]
        callee: Identifier[561,570] name="evaluated"
```

## prints {"mode":"beautify"}: code

```
function load(n) {
  return { first: n, second: n + 1 };
}
function short() {
  var r = load(1), first = r.first, second = r.second;
  return first + second;
}
function twice() {
  var temporaryOne = load(1), a = temporaryOne.first, b = temporaryOne.second;
  var temporaryTwo = load(5), c = temporaryTwo.first, d = temporaryTwo.second;
  return [a, b, c, d];
}
function evaluated() {
  var temporaryResult = load(1),
  a = temporaryResult.first,
  b = temporaryResult.second;
  return a + b + eval("temporaryResult.first");
}
console.log(short(), twice(), evaluated());
```

## prints {"mode":"minify"}: code

```
function load(n){return{first:n,second:n+1}}function short(){var r=load(1),first=r.first,second=r.second;return first+second}function twice(){var temporaryOne=load(1),a=temporaryOne.first,b=temporaryOne.second;var temporaryTwo=load(5),c=temporaryTwo.first,d=temporaryTwo.second;return[a,b,c,d]}function evaluated(){var temporaryResult=load(1),a=temporaryResult.first,b=temporaryResult.second;return a+b+eval("temporaryResult.first")}console.log(short(),twice(),evaluated());
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function load(n){return{first:n,second:n+1}}function short(){var r=load(1);return r.first+r.second}function twice(){var b=load(1),a=b.first,b=b.second,d=load(5),c=d.first,d=d.second;return[a,b,c,d]}function evaluated(){var temporaryResult=load(1),a=temporaryResult.first,b=temporaryResult.second;return a+b+eval("temporaryResult.first")}console.log(short(),twice(),evaluated());
```

## prints {"mode":"copy"}: code

```
function load(n) {
	return { first: n, second: n + 1 };
}
function short() {
	var r = load(1),
		first = r.first,
		second = r.second;
	return first + second;
}
function twice() {
	var temporaryOne = load(1),
		a = temporaryOne.first,
		b = temporaryOne.second;
	var temporaryTwo = load(5),
		c = temporaryTwo.first,
		d = temporaryTwo.second;
	return [a, b, c, d];
}
function evaluated() {
	var temporaryResult = load(1),
		a = temporaryResult.first,
		b = temporaryResult.second;
	return a + b + eval("temporaryResult.first");
}
console.log(short(), twice(), evaluated());

```
