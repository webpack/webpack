## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,139|80,139|78,80]// function[140,148] name[149,154] ([154,155] name[155,156] ,[156,157] name[158,159] )[159,160] {[161,162] var[164,167] name[168,169] =[170,171] ([172,173] ([173,174] name[174,175] =[176,177] name[178,179] )[179,180] ,[180,181] name[182,183] )[183,184] ;[184,185] return[187,193] name[194,195] +/-[196,197] num[198,199] ;[199,200] }[201,202] name[203,210] .[210,211] name[211,214] ([214,215] name[215,220] ([220,221] num[221,222] ,[222,223] num[224,225] )[225,226] )[226,227] ;[227,228] function[229,237] name[238,245] ([245,246] name[246,247] ,[247,248] name[249,250] )[250,251] {[252,253] var[255,258] name[259,260] =[261,262] ([263,264] ([264,265] name[265,266] =[267,268] name[269,270] )[270,271] ,[271,272] name[273,274] )[274,275] ;[275,276] return[278,284] !/~[285,286] name[286,287] ;[287,288] }[289,290] name[291,298] .[298,299] name[299,302] ([302,303] name[303,310] ([310,311] num[311,312] ,[312,313] num[314,315] )[315,316] )[316,317] ;[317,318] function[319,327] name[328,333] ([333,334] name[334,335] ,[335,336] name[337,338] )[338,339] {[340,341] var[343,346] name[347,348] =[349,350] ([351,352] ([352,353] name[353,354] =[355,356] name[357,358] )[358,359] ,[359,360] name[361,362] )[362,363] ;[363,364] return[366,372] name[373,374] .[374,375] name[375,382] ([382,383] num[383,384] )[384,385] ;[385,386] }[387,388] name[389,396] .[396,397] name[397,400] ([400,401] name[401,406] ([406,407] num[407,408] ,[408,409] num[410,411] )[411,412] )[412,413] ;[413,414] function[415,423] name[424,432] ([432,433] name[433,434] ,[434,435] name[436,437] )[437,438] {[439,440] var[442,445] name[446,447] =[448,449] ([450,451] ([451,452] name[452,453] =[454,455] name[456,457] )[457,458] ,[458,459] name[460,461] )[461,462] ;[462,463] return[465,471] name[472,473] .[473,474] name[474,480] ;[480,481] }[482,483] name[484,491] .[491,492] name[492,495] ([495,496] name[496,504] ([504,505] num[505,506] ,[506,507] string[508,512|509,511]="ab" )[512,513] )[513,514] ;[514,515] function[516,524] name[525,529] ([529,530] name[530,531] ,[531,532] name[533,534] )[534,535] {[536,537] var[539,542] name[543,544] =[545,546] ([547,548] ([548,549] name[549,550] =[551,552] name[553,554] )[554,555] ,[555,556] name[557,558] )[558,559] ;[559,560] return[562,568] typeof[569,575] name[576,577] ;[577,578] }[579,580] name[581,588] .[588,589] name[589,592] ([592,593] name[593,597] ([597,598] num[598,599] ,[599,600] string[601,604|602,603]="s" )[604,605] )[605,606] ;[606,607] end=608
```

## parses: tree

```
Program[0,608] sourceType="module"
  body[0]: FunctionDeclaration[140,202]
    id: Identifier[149,154] name="added"
    params[0]: Identifier[155,156] name="a"
    params[1]: Identifier[158,159] name="b"
    body: BlockStatement[161,202]
      body[0]: VariableDeclaration[164,185] kind="var"
        declarations: VariableDeclarator[168,184]
          id: Identifier[168,169] name="c"
          init: SequenceExpression[173,183]
            expressions[0]: AssignmentExpression[174,179] operator="="
              left: Identifier[174,175] name="a"
              right: Identifier[178,179] name="b"
            expressions[1]: Identifier[182,183] name="a"
      body[1]: ReturnStatement[187,200]
        argument: BinaryExpression[194,199] operator="+"
          left: Identifier[194,195] name="c"
          right: Literal[198,199] value=1 raw="1"
  body[1]: ExpressionStatement[203,228]
    expression: CallExpression[203,227]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments: CallExpression[215,226]
        callee: Identifier[215,220] name="added"
        arguments[0]: Literal[221,222] value=1 raw="1"
        arguments[1]: Literal[224,225] value=2 raw="2"
  body[2]: FunctionDeclaration[229,290]
    id: Identifier[238,245] name="negated"
    params[0]: Identifier[246,247] name="a"
    params[1]: Identifier[249,250] name="b"
    body: BlockStatement[252,290]
      body[0]: VariableDeclaration[255,276] kind="var"
        declarations: VariableDeclarator[259,275]
          id: Identifier[259,260] name="c"
          init: SequenceExpression[264,274]
            expressions[0]: AssignmentExpression[265,270] operator="="
              left: Identifier[265,266] name="a"
              right: Identifier[269,270] name="b"
            expressions[1]: Identifier[273,274] name="a"
      body[1]: ReturnStatement[278,288]
        argument: UnaryExpression[285,287] prefix operator="!"
          argument: Identifier[286,287] name="c"
  body[3]: ExpressionStatement[291,318]
    expression: CallExpression[291,317]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments: CallExpression[303,316]
        callee: Identifier[303,310] name="negated"
        arguments[0]: Literal[311,312] value=1 raw="1"
        arguments[1]: Literal[314,315] value=0 raw="0"
  body[4]: FunctionDeclaration[319,388]
    id: Identifier[328,333] name="fixed"
    params[0]: Identifier[334,335] name="a"
    params[1]: Identifier[337,338] name="b"
    body: BlockStatement[340,388]
      body[0]: VariableDeclaration[343,364] kind="var"
        declarations: VariableDeclarator[347,363]
          id: Identifier[347,348] name="c"
          init: SequenceExpression[352,362]
            expressions[0]: AssignmentExpression[353,358] operator="="
              left: Identifier[353,354] name="a"
              right: Identifier[357,358] name="b"
            expressions[1]: Identifier[361,362] name="a"
      body[1]: ReturnStatement[366,386]
        argument: CallExpression[373,385]
          callee: MemberExpression[373,382]
            object: Identifier[373,374] name="c"
            property: Identifier[375,382] name="toFixed"
          arguments: Literal[383,384] value=1 raw="1"
  body[5]: ExpressionStatement[389,414]
    expression: CallExpression[389,413]
      callee: MemberExpression[389,400]
        object: Identifier[389,396] name="console"
        property: Identifier[397,400] name="log"
      arguments: CallExpression[401,412]
        callee: Identifier[401,406] name="fixed"
        arguments[0]: Literal[407,408] value=1 raw="1"
        arguments[1]: Literal[410,411] value=2 raw="2"
  body[6]: FunctionDeclaration[415,483]
    id: Identifier[424,432] name="measured"
    params[0]: Identifier[433,434] name="a"
    params[1]: Identifier[436,437] name="b"
    body: BlockStatement[439,483]
      body[0]: VariableDeclaration[442,463] kind="var"
        declarations: VariableDeclarator[446,462]
          id: Identifier[446,447] name="c"
          init: SequenceExpression[451,461]
            expressions[0]: AssignmentExpression[452,457] operator="="
              left: Identifier[452,453] name="a"
              right: Identifier[456,457] name="b"
            expressions[1]: Identifier[460,461] name="a"
      body[1]: ReturnStatement[465,481]
        argument: MemberExpression[472,480]
          object: Identifier[472,473] name="c"
          property: Identifier[474,480] name="length"
  body[7]: ExpressionStatement[484,515]
    expression: CallExpression[484,514]
      callee: MemberExpression[484,495]
        object: Identifier[484,491] name="console"
        property: Identifier[492,495] name="log"
      arguments: CallExpression[496,513]
        callee: Identifier[496,504] name="measured"
        arguments[0]: Literal[505,506] value=1 raw="1"
        arguments[1]: Literal[508,512] value="ab" raw="\"ab\""
  body[8]: FunctionDeclaration[516,580]
    id: Identifier[525,529] name="kind"
    params[0]: Identifier[530,531] name="a"
    params[1]: Identifier[533,534] name="b"
    body: BlockStatement[536,580]
      body[0]: VariableDeclaration[539,560] kind="var"
        declarations: VariableDeclarator[543,559]
          id: Identifier[543,544] name="c"
          init: SequenceExpression[548,558]
            expressions[0]: AssignmentExpression[549,554] operator="="
              left: Identifier[549,550] name="a"
              right: Identifier[553,554] name="b"
            expressions[1]: Identifier[557,558] name="a"
      body[1]: ReturnStatement[562,578]
        argument: UnaryExpression[569,577] prefix operator="typeof"
          argument: Identifier[576,577] name="c"
  body[9]: ExpressionStatement[581,607]
    expression: CallExpression[581,606]
      callee: MemberExpression[581,592]
        object: Identifier[581,588] name="console"
        property: Identifier[589,592] name="log"
      arguments: CallExpression[593,605]
        callee: Identifier[593,597] name="kind"
        arguments[0]: Literal[598,599] value=1 raw="1"
        arguments[1]: Literal[601,604] value="s" raw="\"s\""
```

## prints {"mode":"beautify"}: code

```
function added(a, b) {
  var c = (a = b, a);
  return c + 1;
}
console.log(added(1, 2));
function negated(a, b) {
  var c = (a = b, a);
  return !c;
}
console.log(negated(1, 0));
function fixed(a, b) {
  var c = (a = b, a);
  return c.toFixed(1);
}
console.log(fixed(1, 2));
function measured(a, b) {
  var c = (a = b, a);
  return c.length;
}
console.log(measured(1, "ab"));
function kind(a, b) {
  var c = (a = b, a);
  return typeof c;
}
console.log(kind(1, "s"));
```

## prints {"mode":"minify"}: code

```
function added(a,b){var c=(a=b,a);return c+1}console.log(added(1,2));function negated(a,b){var c=(a=b,a);return!c}console.log(negated(1,0));function fixed(a,b){var c=(a=b,a);return c.toFixed(1)}console.log(fixed(1,2));function measured(a,b){var c=(a=b,a);return c.length}console.log(measured(1,"ab"));function kind(a,b){var c=(a=b,a);return typeof c}console.log(kind(1,"s"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(3),console.log(!0),console.log("2.0"),console.log("ab".length),console.log("string");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function added(a,b){return(a=b)+1}console.log(added(1,2));function negated(a,b){return!(a=b)}console.log(negated(1,0));function fixed(a,b){return(a=b).toFixed(1)}console.log(fixed(1,2));function measured(a,b){return(a=b).length}console.log(measured(1,"ab"));function kind(a,b){return typeof(a=b)}console.log(kind(1,"s"));
```

## prints {"mode":"copy"}: code

```
// A sequence folding to the literal it ends in prints that literal where its
// name was read, bare but for a number a member is read off.
function added(a, b) {
	var c = ((a = b), a);
	return c + 1;
}
console.log(added(1, 2));
function negated(a, b) {
	var c = ((a = b), a);
	return !c;
}
console.log(negated(1, 0));
function fixed(a, b) {
	var c = ((a = b), a);
	return c.toFixed(1);
}
console.log(fixed(1, 2));
function measured(a, b) {
	var c = ((a = b), a);
	return c.length;
}
console.log(measured(1, "ab"));
function kind(a, b) {
	var c = ((a = b), a);
	return typeof c;
}
console.log(kind(1, "s"));

```
