## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] var[25,28] name[29,33] ;[33,34] switch[36,42] ([43,44] name[44,48] .[48,49] name[49,52] )[52,53] {[54,55] case[58,62] num[63,64] :[64,65] name[69,73] =[74,75] string[76,82|77,81]="five" ;[82,83] break[87,92] ;[92,93] default[96,103] :[103,104] name[108,112] =[113,114] string[115,122|116,121]="other" ;[122,123] }[125,126] return[128,134] name[135,139] ;[139,140] }[141,142] function[143,151] name[152,161] ([161,162] name[162,166] )[166,167] {[168,169] name[171,174] name[175,179] ;[179,180] switch[182,188] ([189,190] name[190,194] .[194,195] name[195,198] )[198,199] {[200,201] case[204,208] num[209,210] :[210,211] name[215,219] =[220,221] string[222,228|223,227]="five" ;[228,229] break[233,238] ;[238,239] default[242,249] :[249,250] name[254,258] =[259,260] string[261,268|262,267]="other" ;[268,269] break[273,278] ;[278,279] }[281,282] return[284,290] name[291,295] ;[295,296] }[297,298] function[299,307] name[308,320] ([320,321] name[321,325] )[325,326] {[327,328] var[330,333] name[334,338] ;[338,339] switch[341,347] ([348,349] name[349,353] .[353,354] name[354,357] )[357,358] {[359,360] case[363,367] num[368,369] :[369,370] name[374,378] =[379,380] string[381,387|382,386]="five" ;[387,388] default[391,398] :[398,399] name[403,407] =[408,409] string[410,417|411,416]="other" ;[417,418] }[420,421] return[423,429] name[430,434] ;[434,435] }[436,437] name[438,445] .[445,446] name[446,449] ([449,450] name[450,456] ([456,457] {[457,458] name[459,462] :[462,463] num[464,465] }[466,467] )[467,468] ,[468,469] name[470,476] ([476,477] {[477,478] }[478,479] )[479,480] ,[480,481] name[482,491] ([491,492] {[492,493] name[494,497] :[497,498] num[499,500] }[501,502] )[502,503] ,[503,504] name[505,514] ([514,515] {[515,516] }[516,517] )[517,518] ,[518,519] name[520,532] ([532,533] {[533,534] name[535,538] :[538,539] num[540,541] }[542,543] )[543,544] )[544,545] ;[545,546] end=547
```

## parses: tree

```
Program[0,547] sourceType="module"
  body[0]: FunctionDeclaration[0,142]
    id: Identifier[9,15] name="chosen"
    params: Identifier[16,20] name="node"
    body: BlockStatement[22,142]
      body[0]: VariableDeclaration[25,34] kind="var"
        declarations: VariableDeclarator[29,33]
          id: Identifier[29,33] name="kind"
      body[1]: SwitchStatement[36,126]
        discriminant: MemberExpression[44,52]
          object: Identifier[44,48] name="node"
          property: Identifier[49,52] name="tag"
        cases[0]: SwitchCase[58,93]
          test: Literal[63,64] value=5 raw="5"
          consequent[0]: ExpressionStatement[69,83]
            expression: AssignmentExpression[69,82] operator="="
              left: Identifier[69,73] name="kind"
              right: Literal[76,82] value="five" raw="\"five\""
          consequent[1]: BreakStatement[87,93]
        cases[1]: SwitchCase[96,123]
          consequent: ExpressionStatement[108,123]
            expression: AssignmentExpression[108,122] operator="="
              left: Identifier[108,112] name="kind"
              right: Literal[115,122] value="other" raw="\"other\""
      body[2]: ReturnStatement[128,140]
        argument: Identifier[135,139] name="kind"
  body[1]: FunctionDeclaration[143,298]
    id: Identifier[152,161] name="chosenLet"
    params: Identifier[162,166] name="node"
    body: BlockStatement[168,298]
      body[0]: VariableDeclaration[171,180] kind="let"
        declarations: VariableDeclarator[175,179]
          id: Identifier[175,179] name="kind"
      body[1]: SwitchStatement[182,282]
        discriminant: MemberExpression[190,198]
          object: Identifier[190,194] name="node"
          property: Identifier[195,198] name="tag"
        cases[0]: SwitchCase[204,239]
          test: Literal[209,210] value=5 raw="5"
          consequent[0]: ExpressionStatement[215,229]
            expression: AssignmentExpression[215,228] operator="="
              left: Identifier[215,219] name="kind"
              right: Literal[222,228] value="five" raw="\"five\""
          consequent[1]: BreakStatement[233,239]
        cases[1]: SwitchCase[242,279]
          consequent[0]: ExpressionStatement[254,269]
            expression: AssignmentExpression[254,268] operator="="
              left: Identifier[254,258] name="kind"
              right: Literal[261,268] value="other" raw="\"other\""
          consequent[1]: BreakStatement[273,279]
      body[2]: ReturnStatement[284,296]
        argument: Identifier[291,295] name="kind"
  body[2]: FunctionDeclaration[299,437]
    id: Identifier[308,320] name="fallsThrough"
    params: Identifier[321,325] name="node"
    body: BlockStatement[327,437]
      body[0]: VariableDeclaration[330,339] kind="var"
        declarations: VariableDeclarator[334,338]
          id: Identifier[334,338] name="kind"
      body[1]: SwitchStatement[341,421]
        discriminant: MemberExpression[349,357]
          object: Identifier[349,353] name="node"
          property: Identifier[354,357] name="tag"
        cases[0]: SwitchCase[363,388]
          test: Literal[368,369] value=5 raw="5"
          consequent: ExpressionStatement[374,388]
            expression: AssignmentExpression[374,387] operator="="
              left: Identifier[374,378] name="kind"
              right: Literal[381,387] value="five" raw="\"five\""
        cases[1]: SwitchCase[391,418]
          consequent: ExpressionStatement[403,418]
            expression: AssignmentExpression[403,417] operator="="
              left: Identifier[403,407] name="kind"
              right: Literal[410,417] value="other" raw="\"other\""
      body[2]: ReturnStatement[423,435]
        argument: Identifier[430,434] name="kind"
  body[3]: ExpressionStatement[438,546]
    expression: CallExpression[438,545]
      callee: MemberExpression[438,449]
        object: Identifier[438,445] name="console"
        property: Identifier[446,449] name="log"
      arguments[0]: CallExpression[450,468]
        callee: Identifier[450,456] name="chosen"
        arguments: ObjectExpression[457,467]
          properties: Property[459,465] kind="init"
            key: Identifier[459,462] name="tag"
            value: Literal[464,465] value=5 raw="5"
      arguments[1]: CallExpression[470,480]
        callee: Identifier[470,476] name="chosen"
        arguments: ObjectExpression[477,479]
      arguments[2]: CallExpression[482,503]
        callee: Identifier[482,491] name="chosenLet"
        arguments: ObjectExpression[492,502]
          properties: Property[494,500] kind="init"
            key: Identifier[494,497] name="tag"
            value: Literal[499,500] value=5 raw="5"
      arguments[3]: CallExpression[505,518]
        callee: Identifier[505,514] name="chosenLet"
        arguments: ObjectExpression[515,517]
      arguments[4]: CallExpression[520,544]
        callee: Identifier[520,532] name="fallsThrough"
        arguments: ObjectExpression[533,543]
          properties: Property[535,541] kind="init"
            key: Identifier[535,538] name="tag"
            value: Literal[540,541] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function chosen(node) {
  var kind;
  switch (node.tag) {
    case 5:
    kind = "five";
    break;
    default:
    kind = "other";
  }
  return kind;
}
function chosenLet(node) {
  let kind;
  switch (node.tag) {
    case 5:
    kind = "five";
    break;
    default:
    kind = "other";
    break;
  }
  return kind;
}
function fallsThrough(node) {
  var kind;
  switch (node.tag) {
    case 5:
    kind = "five";
    default:
    kind = "other";
  }
  return kind;
}
console.log(
  chosen({ tag: 5 }),
  chosen({}),
  chosenLet({ tag: 5 }),
  chosenLet({}),
  fallsThrough({ tag: 5 })
);
```

## prints {"mode":"minify"}: code

```
function chosen(node){var kind;switch(node.tag){case 5:kind="five";break;default:kind="other"}return kind}function chosenLet(node){let kind;switch(node.tag){case 5:kind="five";break;default:kind="other";break}return kind}function fallsThrough(node){var kind;switch(node.tag){case 5:kind="five";default:kind="other"}return kind}console.log(chosen({tag:5}),chosen({}),chosenLet({tag:5}),chosenLet({}),fallsThrough({tag:5}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function chosen(node){return node.tag===5?"five":"other"}function chosenLet(node){return node.tag===5?"five":"other"}function fallsThrough(node){var kind;if(node.tag===5)kind="five";kind="other";return kind}console.log(chosen({tag:5}),chosen({}),chosenLet({tag:5}),chosenLet({}),fallsThrough({tag:5}));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function chosen(node){return node.tag===5?`five`:`other`}function chosenLet(node){return node.tag===5?`five`:`other`}function fallsThrough(node){var kind;if(node.tag===5)kind=`five`;kind=`other`;return kind}console.log(chosen({tag:5}),chosen({}),chosenLet({tag:5}),chosenLet({}),fallsThrough({tag:5}));
```

## prints {"mode":"copy"}: code

```
function chosen(node) {
	var kind;
	switch (node.tag) {
		case 5:
			kind = "five";
			break;
		default:
			kind = "other";
	}
	return kind;
}
function chosenLet(node) {
	let kind;
	switch (node.tag) {
		case 5:
			kind = "five";
			break;
		default:
			kind = "other";
			break;
	}
	return kind;
}
function fallsThrough(node) {
	var kind;
	switch (node.tag) {
		case 5:
			kind = "five";
		default:
			kind = "other";
	}
	return kind;
}
console.log(chosen({ tag: 5 }), chosen({}), chosenLet({ tag: 5 }), chosenLet({}), fallsThrough({ tag: 5 }));

```
