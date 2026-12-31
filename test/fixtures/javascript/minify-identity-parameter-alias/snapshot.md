## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[27,33] name[34,39] ;[39,40] }[41,42] function[43,51] name[52,57] ([57,58] name[58,63] )[63,64] {[65,66] const[68,73] name[74,79] =[80,81] name[82,90] ([90,91] name[91,96] )[96,97] ;[97,98] return[100,106] name[107,112] .[112,113] name[113,117] +/-[118,119] name[120,125] .[125,126] name[126,131] ;[131,132] }[133,134] function[135,143] name[144,149] ([149,150] name[150,155] )[155,156] {[157,158] const[160,165] name[166,171] =[172,173] name[174,182] ([182,183] name[183,188] )[188,189] ;[189,190] name[192,197] ++/--[197,199] ;[199,200] return[202,208] [[209,210] name[210,215] ,[215,216] name[217,222] ][222,223] ;[223,224] }[225,226] function[227,235] name[236,242] ([242,243] name[243,248] )[248,249] {[250,251] const[253,258] name[259,264] =[265,266] name[267,275] ([275,276] name[276,281] ,[281,282] name[283,290] .[290,291] name[291,294] ([294,295] string[295,302|296,301]="extra" )[302,303] )[303,304] ;[304,305] return[307,313] name[314,319] +/-[320,321] name[322,330] ([330,331] name[331,336] ,[336,337] name[338,345] .[345,346] name[346,349] ([349,350] string[350,357|351,356]="again" )[357,358] )[358,359] ;[359,360] }[361,362] name[363,370] .[370,371] name[371,374] ([374,375] name[375,380] ([380,381] {[381,382] name[383,387] :[387,388] num[389,390] ,[390,391] name[392,397] :[397,398] num[399,400] }[401,402] )[402,403] ,[403,404] name[405,410] ([410,411] num[411,412] )[412,413] ,[413,414] name[415,421] ([421,422] num[422,423] )[423,424] )[424,425] ;[425,426] name[427,434] .[434,435] name[435,438] ([438,439] name[439,444] ([444,445] {[445,446] name[447,451] :[451,452] num[453,454] ,[454,455] name[456,461] :[461,462] num[463,464] }[465,466] )[466,467] ,[467,468] name[469,474] ([474,475] num[475,476] )[476,477] ,[477,478] name[479,485] ([485,486] num[486,487] )[487,488] )[488,489] ;[489,490] end=491
```

## parses: tree

```
Program[0,491] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,17] name="identity"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,42]
      body: ReturnStatement[27,40]
        argument: Identifier[34,39] name="value"
  body[1]: FunctionDeclaration[43,134]
    id: Identifier[52,57] name="twice"
    params: Identifier[58,63] name="input"
    body: BlockStatement[65,134]
      body[0]: VariableDeclaration[68,98] kind="const"
        declarations: VariableDeclarator[74,97]
          id: Identifier[74,79] name="alias"
          init: CallExpression[82,97]
            callee: Identifier[82,90] name="identity"
            arguments: Identifier[91,96] name="input"
      body[1]: ReturnStatement[100,132]
        argument: BinaryExpression[107,131] operator="+"
          left: MemberExpression[107,117]
            object: Identifier[107,112] name="alias"
            property: Identifier[113,117] name="left"
          right: MemberExpression[120,131]
            object: Identifier[120,125] name="alias"
            property: Identifier[126,131] name="right"
  body[2]: FunctionDeclaration[135,226]
    id: Identifier[144,149] name="write"
    params: Identifier[150,155] name="input"
    body: BlockStatement[157,226]
      body[0]: VariableDeclaration[160,190] kind="const"
        declarations: VariableDeclarator[166,189]
          id: Identifier[166,171] name="alias"
          init: CallExpression[174,189]
            callee: Identifier[174,182] name="identity"
            arguments: Identifier[183,188] name="input"
      body[1]: ExpressionStatement[192,200]
        expression: UpdateExpression[192,199] operator="++"
          argument: Identifier[192,197] name="input"
      body[2]: ReturnStatement[202,224]
        argument: ArrayExpression[209,223]
          elements[0]: Identifier[210,215] name="alias"
          elements[1]: Identifier[217,222] name="input"
  body[3]: FunctionDeclaration[227,362]
    id: Identifier[236,242] name="effect"
    params: Identifier[243,248] name="input"
    body: BlockStatement[250,362]
      body[0]: VariableDeclaration[253,305] kind="const"
        declarations: VariableDeclarator[259,304]
          id: Identifier[259,264] name="alias"
          init: CallExpression[267,304]
            callee: Identifier[267,275] name="identity"
            arguments[0]: Identifier[276,281] name="input"
            arguments[1]: CallExpression[283,303]
              callee: MemberExpression[283,294]
                object: Identifier[283,290] name="console"
                property: Identifier[291,294] name="log"
              arguments: Literal[295,302] value="extra" raw="\"extra\""
      body[1]: ReturnStatement[307,360]
        argument: BinaryExpression[314,359] operator="+"
          left: Identifier[314,319] name="alias"
          right: CallExpression[322,359]
            callee: Identifier[322,330] name="identity"
            arguments[0]: Identifier[331,336] name="input"
            arguments[1]: CallExpression[338,358]
              callee: MemberExpression[338,349]
                object: Identifier[338,345] name="console"
                property: Identifier[346,349] name="log"
              arguments: Literal[350,357] value="again" raw="\"again\""
  body[4]: ExpressionStatement[363,426]
    expression: CallExpression[363,425]
      callee: MemberExpression[363,374]
        object: Identifier[363,370] name="console"
        property: Identifier[371,374] name="log"
      arguments[0]: CallExpression[375,403]
        callee: Identifier[375,380] name="twice"
        arguments: ObjectExpression[381,402]
          properties[0]: Property[383,390] kind="init"
            key: Identifier[383,387] name="left"
            value: Literal[389,390] value=1 raw="1"
          properties[1]: Property[392,400] kind="init"
            key: Identifier[392,397] name="right"
            value: Literal[399,400] value=2 raw="2"
      arguments[1]: CallExpression[405,413]
        callee: Identifier[405,410] name="write"
        arguments: Literal[411,412] value=4 raw="4"
      arguments[2]: CallExpression[415,424]
        callee: Identifier[415,421] name="effect"
        arguments: Literal[422,423] value=3 raw="3"
  body[5]: ExpressionStatement[427,490]
    expression: CallExpression[427,489]
      callee: MemberExpression[427,438]
        object: Identifier[427,434] name="console"
        property: Identifier[435,438] name="log"
      arguments[0]: CallExpression[439,467]
        callee: Identifier[439,444] name="twice"
        arguments: ObjectExpression[445,466]
          properties[0]: Property[447,454] kind="init"
            key: Identifier[447,451] name="left"
            value: Literal[453,454] value=4 raw="4"
          properties[1]: Property[456,464] kind="init"
            key: Identifier[456,461] name="right"
            value: Literal[463,464] value=5 raw="5"
      arguments[1]: CallExpression[469,477]
        callee: Identifier[469,474] name="write"
        arguments: Literal[475,476] value=2 raw="2"
      arguments[2]: CallExpression[479,488]
        callee: Identifier[479,485] name="effect"
        arguments: Literal[486,487] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function identity(value) {
  return value;
}
function twice(input) {
  const alias = identity(input);
  return alias.left + alias.right;
}
function write(input) {
  const alias = identity(input);
  input++;
  return [alias, input];
}
function effect(input) {
  const alias = identity(input, console.log("extra"));
  return alias + identity(input, console.log("again"));
}
console.log(twice({ left: 1, right: 2 }), write(4), effect(3));
console.log(twice({ left: 4, right: 5 }), write(2), effect(1));
```

## prints {"mode":"minify"}: code

```
function identity(value){return value}function twice(input){const alias=identity(input);return alias.left+alias.right}function write(input){const alias=identity(input);input++;return[alias,input]}function effect(input){const alias=identity(input,console.log("extra"));return alias+identity(input,console.log("again"))}console.log(twice({left:1,right:2}),write(4),effect(3));console.log(twice({left:4,right:5}),write(2),effect(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
function identity(value){return value}function twice(input){return input.left+input.right}function write(input){let alias=input;return input++,[alias,input]}function effect(input){return identity(input,console.log(`extra`))+identity(input,console.log(`again`))}console.log(twice({left:1,right:2}),write(4),effect(3)),console.log(twice({left:4,right:5}),write(2),effect(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020}: code

```
function identity(t){return t}function twice(t){return t.left+t.right}function write(t){let e=t;return t++,[e,t]}function effect(t){return identity(t,console.log(`extra`))+identity(t,console.log(`again`))}console.log(twice({left:1,right:2}),write(4),effect(3)),console.log(twice({left:4,right:5}),write(2),effect(1));
```

## prints {"mode":"copy"}: code

```
function identity(value) { return value; }
function twice(input) {
	const alias = identity(input);
	return alias.left + alias.right;
}
function write(input) {
	const alias = identity(input);
	input++;
	return [alias, input];
}
function effect(input) {
	const alias = identity(input, console.log("extra"));
	return alias + identity(input, console.log("again"));
}
console.log(twice({ left: 1, right: 2 }), write(4), effect(3));
console.log(twice({ left: 4, right: 5 }), write(2), effect(1));

```
