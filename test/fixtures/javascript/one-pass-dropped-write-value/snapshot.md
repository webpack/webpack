## tokenizes: tokens

```
comment[0,73|2,73|0,2]// function[74,82] name[83,91] ([91,92] )[92,93] {[94,95] function[97,105] name[106,107] ([107,108] )[108,109] {[110,111] }[111,112] return[114,120] ([121,122] name[122,123] =[124,125] num[126,127] )[127,128] ,[128,129] !/~[130,131] !/~[131,132] name[132,133] ;[133,134] }[135,136] name[137,144] .[144,145] name[145,148] ([148,149] name[149,157] ([157,158] )[158,159] )[159,160] ;[160,161] function[162,170] name[171,176] ([176,177] )[177,178] {[179,180] var[182,185] name[186,187] ;[187,188] return[190,196] ([197,198] name[198,199] =[200,201] num[202,203] )[203,204] ,[204,205] !/~[206,207] !/~[207,208] name[208,209] ;[209,210] }[211,212] name[213,220] .[220,221] name[221,224] ([224,225] name[225,230] ([230,231] )[231,232] )[232,233] ;[233,234] name[235,242] .[242,243] name[243,246] ([246,247] ([249,250] function[250,258] ([259,260] )[260,261] {[262,263] var[266,269] name[270,271] ;[271,272] return[275,281] ([282,283] name[283,284] =[285,286] num[287,288] )[288,289] ,[289,290] !/~[291,292] !/~[292,293] name[293,294] ;[294,295] }[297,298] )[298,299] ([299,300] )[300,301] )[302,303] ;[303,304] function[305,313] name[314,321] ([321,322] )[322,323] {[324,325] var[327,330] name[331,332] ;[332,333] return[335,341] !/~[342,343] ([343,344] name[344,345] =[346,347] num[348,349] )[349,350] ;[350,351] }[352,353] name[354,361] .[361,362] name[362,365] ([365,366] name[366,373] ([373,374] )[374,375] ,[375,376] name[377,384] ([384,385] )[385,386] .[386,387] name[387,395] ([395,396] )[396,397] )[397,398] ;[398,399] function[400,408] name[409,414] ([414,415] )[415,416] {[417,418] var[420,423] name[424,425] ;[425,426] return[428,434] ([435,436] name[436,437] =[438,439] num[440,441] )[441,442] +/-[443,444] num[445,446] ;[446,447] }[448,449] name[450,457] .[457,458] name[458,461] ([461,462] name[462,467] ([467,468] )[468,469] )[469,470] ;[470,471] comment[472,523|474,523|472,474]// function[524,532] name[533,537] ([537,538] )[538,539] {[540,541] function[543,551] name[552,553] ([553,554] )[554,555] {[556,557] }[557,558] var[560,563] name[564,565] =[566,567] name[568,569] ;[569,570] name[572,573] =[574,575] num[576,577] ;[577,578] return[580,586] [[587,588] typeof[588,594] name[595,596] ,[596,597] typeof[598,604] name[605,606] ][606,607] ;[607,608] }[609,610] name[611,618] .[618,619] name[619,622] ([622,623] name[623,627] ([627,628] )[628,629] )[629,630] ;[630,631] function[632,640] name[641,650] ([650,651] )[651,652] {[653,654] function[656,664] name[665,666] ([666,667] )[667,668] {[669,670] }[670,671] name[673,677] ([677,678] string[678,680|679,679]="" )[680,681] ;[681,682] name[684,685] =[686,687] num[688,689] ;[689,690] return[692,698] !/~[699,700] !/~[700,701] name[701,702] ;[702,703] }[704,705] name[706,713] .[713,714] name[714,717] ([717,718] name[718,727] ([727,728] )[728,729] )[729,730] ;[730,731] end=732
```

## parses: tree

```
Program[0,732] sourceType="module"
  body[0]: FunctionDeclaration[74,136]
    id: Identifier[83,91] name="declared"
    body: BlockStatement[94,136]
      body[0]: FunctionDeclaration[97,112]
        id: Identifier[106,107] name="g"
        body: BlockStatement[110,112]
      body[1]: ReturnStatement[114,134]
        argument: SequenceExpression[121,133]
          expressions[0]: AssignmentExpression[122,127] operator="="
            left: Identifier[122,123] name="g"
            right: Literal[126,127] value=0 raw="0"
          expressions[1]: UnaryExpression[130,133] prefix operator="!"
            argument: UnaryExpression[131,133] prefix operator="!"
              argument: Identifier[132,133] name="g"
  body[1]: ExpressionStatement[137,161]
    expression: CallExpression[137,160]
      callee: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
      arguments: CallExpression[149,159]
        callee: Identifier[149,157] name="declared"
  body[2]: FunctionDeclaration[162,212]
    id: Identifier[171,176] name="local"
    body: BlockStatement[179,212]
      body[0]: VariableDeclaration[182,188] kind="var"
        declarations: VariableDeclarator[186,187]
          id: Identifier[186,187] name="g"
      body[1]: ReturnStatement[190,210]
        argument: SequenceExpression[197,209]
          expressions[0]: AssignmentExpression[198,203] operator="="
            left: Identifier[198,199] name="g"
            right: Literal[202,203] value=0 raw="0"
          expressions[1]: UnaryExpression[206,209] prefix operator="!"
            argument: UnaryExpression[207,209] prefix operator="!"
              argument: Identifier[208,209] name="g"
  body[3]: ExpressionStatement[213,234]
    expression: CallExpression[213,233]
      callee: MemberExpression[213,224]
        object: Identifier[213,220] name="console"
        property: Identifier[221,224] name="log"
      arguments: CallExpression[225,232]
        callee: Identifier[225,230] name="local"
  body[4]: ExpressionStatement[235,304]
    expression: CallExpression[235,303]
      callee: MemberExpression[235,246]
        object: Identifier[235,242] name="console"
        property: Identifier[243,246] name="log"
      arguments: CallExpression[249,301]
        callee: FunctionExpression[250,298]
          body: BlockStatement[262,298]
            body[0]: VariableDeclaration[266,272] kind="var"
              declarations: VariableDeclarator[270,271]
                id: Identifier[270,271] name="g"
            body[1]: ReturnStatement[275,295]
              argument: SequenceExpression[282,294]
                expressions[0]: AssignmentExpression[283,288] operator="="
                  left: Identifier[283,284] name="g"
                  right: Literal[287,288] value=0 raw="0"
                expressions[1]: UnaryExpression[291,294] prefix operator="!"
                  argument: UnaryExpression[292,294] prefix operator="!"
                    argument: Identifier[293,294] name="g"
  body[5]: FunctionDeclaration[305,353]
    id: Identifier[314,321] name="negated"
    body: BlockStatement[324,353]
      body[0]: VariableDeclaration[327,333] kind="var"
        declarations: VariableDeclarator[331,332]
          id: Identifier[331,332] name="g"
      body[1]: ReturnStatement[335,351]
        argument: UnaryExpression[342,350] prefix operator="!"
          argument: AssignmentExpression[344,349] operator="="
            left: Identifier[344,345] name="g"
            right: Literal[348,349] value=0 raw="0"
  body[6]: ExpressionStatement[354,399]
    expression: CallExpression[354,398]
      callee: MemberExpression[354,365]
        object: Identifier[354,361] name="console"
        property: Identifier[362,365] name="log"
      arguments[0]: CallExpression[366,375]
        callee: Identifier[366,373] name="negated"
      arguments[1]: CallExpression[377,397]
        callee: MemberExpression[377,395]
          object: CallExpression[377,386]
            callee: Identifier[377,384] name="negated"
          property: Identifier[387,395] name="toString"
  body[7]: FunctionDeclaration[400,449]
    id: Identifier[409,414] name="added"
    body: BlockStatement[417,449]
      body[0]: VariableDeclaration[420,426] kind="var"
        declarations: VariableDeclarator[424,425]
          id: Identifier[424,425] name="g"
      body[1]: ReturnStatement[428,447]
        argument: BinaryExpression[435,446] operator="+"
          left: AssignmentExpression[436,441] operator="="
            left: Identifier[436,437] name="g"
            right: Literal[440,441] value=1 raw="1"
          right: Literal[445,446] value=1 raw="1"
  body[8]: ExpressionStatement[450,471]
    expression: CallExpression[450,470]
      callee: MemberExpression[450,461]
        object: Identifier[450,457] name="console"
        property: Identifier[458,461] name="log"
      arguments: CallExpression[462,469]
        callee: Identifier[462,467] name="added"
  body[9]: FunctionDeclaration[524,610]
    id: Identifier[533,537] name="read"
    body: BlockStatement[540,610]
      body[0]: FunctionDeclaration[543,558]
        id: Identifier[552,553] name="g"
        body: BlockStatement[556,558]
      body[1]: VariableDeclaration[560,570] kind="var"
        declarations: VariableDeclarator[564,569]
          id: Identifier[564,565] name="r"
          init: Identifier[568,569] name="g"
      body[2]: ExpressionStatement[572,578]
        expression: AssignmentExpression[572,577] operator="="
          left: Identifier[572,573] name="g"
          right: Literal[576,577] value=1 raw="1"
      body[3]: ReturnStatement[580,608]
        argument: ArrayExpression[587,607]
          elements[0]: UnaryExpression[588,596] prefix operator="typeof"
            argument: Identifier[595,596] name="r"
          elements[1]: UnaryExpression[598,606] prefix operator="typeof"
            argument: Identifier[605,606] name="g"
  body[10]: ExpressionStatement[611,631]
    expression: CallExpression[611,630]
      callee: MemberExpression[611,622]
        object: Identifier[611,618] name="console"
        property: Identifier[619,622] name="log"
      arguments: CallExpression[623,629]
        callee: Identifier[623,627] name="read"
  body[11]: FunctionDeclaration[632,705]
    id: Identifier[641,650] name="evaluated"
    body: BlockStatement[653,705]
      body[0]: FunctionDeclaration[656,671]
        id: Identifier[665,666] name="g"
        body: BlockStatement[669,671]
      body[1]: ExpressionStatement[673,682]
        expression: CallExpression[673,681]
          callee: Identifier[673,677] name="eval"
          arguments: Literal[678,680] raw="\"\""
      body[2]: ExpressionStatement[684,690]
        expression: AssignmentExpression[684,689] operator="="
          left: Identifier[684,685] name="g"
          right: Literal[688,689] value=0 raw="0"
      body[3]: ReturnStatement[692,703]
        argument: UnaryExpression[699,702] prefix operator="!"
          argument: UnaryExpression[700,702] prefix operator="!"
            argument: Identifier[701,702] name="g"
  body[12]: ExpressionStatement[706,731]
    expression: CallExpression[706,730]
      callee: MemberExpression[706,717]
        object: Identifier[706,713] name="console"
        property: Identifier[714,717] name="log"
      arguments: CallExpression[718,729]
        callee: Identifier[718,727] name="evaluated"
```

## prints {"mode":"beautify"}: code

```
function declared() {
  function g() {}
  return g = 0, !!g;
}
console.log(declared());
function local() {
  var g;
  return g = 0, !!g;
}
console.log(local());
console.log(
  function () {
    var g;
    return g = 0, !!g;
  }()
);
function negated() {
  var g;
  return !(g = 0);
}
console.log(negated(), negated().toString());
function added() {
  var g;
  return (g = 1) + 1;
}
console.log(added());
function read() {
  function g() {}
  var r = g;
  g = 1;
  return [typeof r, typeof g];
}
console.log(read());
function evaluated() {
  function g() {}
  eval("");
  g = 0;
  return !!g;
}
console.log(evaluated());
```

## prints {"mode":"minify"}: code

```
function declared(){function g(){}return g=0,!!g}console.log(declared());function local(){var g;return g=0,!!g}console.log(local());console.log(function(){var g;return g=0,!!g}());function negated(){var g;return!(g=0)}console.log(negated(),negated().toString());function added(){var g;return(g=1)+1}console.log(added());function read(){function g(){}var r=g;g=1;return[typeof r,typeof g]}console.log(read());function evaluated(){function g(){}eval("");g=0;return!!g}console.log(evaluated());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function declared(){return!1}console.log(declared());function local(){return!1}console.log(local()),console.log(!1);function negated(){return!0}console.log(negated(),negated().toString());function added(){return 2}console.log(added());function read(){function g(){}var r=g;g=1;return[typeof r,typeof g]}console.log(read());function evaluated(){function g(){}eval("");return!!(g=0)}console.log(evaluated());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function declared(){return!1}console.log(declared());function local(){return!1}console.log(local()),console.log(!1);function negated(){return!0}console.log(negated(),negated().toString());function added(){return 2}console.log(added());function read(){function g(){}var r=g;g=1;return[typeof r,typeof g]}console.log(read());function evaluated(){function g(){}eval("");return!!(g=0)}console.log(evaluated());
```

## prints {"mode":"copy"}: code

```
// A write that goes prints its value, which then folds where it is read.
function declared() {
	function g() {}
	return (g = 0), !!g;
}
console.log(declared());
function local() {
	var g;
	return (g = 0), !!g;
}
console.log(local());
console.log(
	(function () {
		var g;
		return (g = 0), !!g;
	})()
);
function negated() {
	var g;
	return !(g = 0);
}
console.log(negated(), negated().toString());
function added() {
	var g;
	return (g = 1) + 1;
}
console.log(added());
// A name read keeps its write; `eval` may read it.
function read() {
	function g() {}
	var r = g;
	g = 1;
	return [typeof r, typeof g];
}
console.log(read());
function evaluated() {
	function g() {}
	eval("");
	g = 0;
	return !!g;
}
console.log(evaluated());

```
