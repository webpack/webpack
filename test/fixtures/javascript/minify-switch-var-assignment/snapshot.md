## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,17] )[17,18] {[19,20] var[22,25] name[26,31] ;[31,32] switch[34,40] ([41,42] name[42,45] )[45,46] {[47,48] case[51,55] num[56,57] :[57,58] name[62,67] =[68,69] name[70,73] +/-[74,75] num[76,78] ;[78,79] break[83,88] ;[88,89] case[92,96] num[97,98] :[98,99] name[103,108] =[109,110] name[111,114] +/-[115,116] num[117,119] ;[119,120] break[124,129] ;[129,130] default[133,140] :[140,141] name[145,150] =[151,152] name[153,156] +/-[157,158] num[159,161] ;[161,162] }[164,165] return[167,173] name[174,179] ;[179,180] }[181,182] function[183,191] name[192,198] ([198,199] name[199,202] )[202,203] {[204,205] var[207,210] name[211,216] ;[216,217] switch[219,225] ([226,227] name[227,230] )[230,231] {[232,233] case[236,240] num[241,242] :[242,243] name[247,252] =[253,254] name[255,258] ;[258,259] break[263,268] ;[268,269] default[272,279] :[279,280] name[284,287] name[288,293] =[294,295] name[296,299] ;[299,300] return[304,310] name[311,316] ;[316,317] }[319,320] return[322,328] name[329,334] ;[334,335] }[336,337] name[338,348] .[348,349] name[349,355] =[356,357] name[358,364] ;[364,365] name[366,373] .[373,374] name[374,377] ([377,378] name[378,382] ([382,383] num[383,384] )[384,385] ,[385,386] name[387,391] ([391,392] num[392,393] )[393,394] ,[394,395] name[396,400] ([400,401] num[401,402] )[402,403] ,[403,404] name[405,415] .[415,416] name[416,422] ([422,423] num[423,424] )[424,425] )[425,426] ;[426,427] end=428
```

## parses: tree

```
Program[0,428] sourceType="module"
  body[0]: FunctionDeclaration[0,182]
    id: Identifier[9,13] name="pick"
    params: Identifier[14,17] name="key"
    body: BlockStatement[19,182]
      body[0]: VariableDeclaration[22,32] kind="var"
        declarations: VariableDeclarator[26,31]
          id: Identifier[26,31] name="value"
      body[1]: SwitchStatement[34,165]
        discriminant: Identifier[42,45] name="key"
        cases[0]: SwitchCase[51,89]
          test: Literal[56,57] value=1 raw="1"
          consequent[0]: ExpressionStatement[62,79]
            expression: AssignmentExpression[62,78] operator="="
              left: Identifier[62,67] name="value"
              right: BinaryExpression[70,78] operator="+"
                left: Identifier[70,73] name="key"
                right: Literal[76,78] value=10 raw="10"
          consequent[1]: BreakStatement[83,89]
        cases[1]: SwitchCase[92,130]
          test: Literal[97,98] value=2 raw="2"
          consequent[0]: ExpressionStatement[103,120]
            expression: AssignmentExpression[103,119] operator="="
              left: Identifier[103,108] name="value"
              right: BinaryExpression[111,119] operator="+"
                left: Identifier[111,114] name="key"
                right: Literal[117,119] value=20 raw="20"
          consequent[1]: BreakStatement[124,130]
        cases[2]: SwitchCase[133,162]
          consequent: ExpressionStatement[145,162]
            expression: AssignmentExpression[145,161] operator="="
              left: Identifier[145,150] name="value"
              right: BinaryExpression[153,161] operator="+"
                left: Identifier[153,156] name="key"
                right: Literal[159,161] value=30 raw="30"
      body[2]: ReturnStatement[167,180]
        argument: Identifier[174,179] name="value"
  body[1]: FunctionDeclaration[183,337]
    id: Identifier[192,198] name="shadow"
    params: Identifier[199,202] name="key"
    body: BlockStatement[204,337]
      body[0]: VariableDeclaration[207,217] kind="var"
        declarations: VariableDeclarator[211,216]
          id: Identifier[211,216] name="value"
      body[1]: SwitchStatement[219,320]
        discriminant: Identifier[227,230] name="key"
        cases[0]: SwitchCase[236,269]
          test: Literal[241,242] value=1 raw="1"
          consequent[0]: ExpressionStatement[247,259]
            expression: AssignmentExpression[247,258] operator="="
              left: Identifier[247,252] name="value"
              right: Identifier[255,258] name="key"
          consequent[1]: BreakStatement[263,269]
        cases[1]: SwitchCase[272,317]
          consequent[0]: VariableDeclaration[284,300] kind="let"
            declarations: VariableDeclarator[288,299]
              id: Identifier[288,293] name="value"
              init: Identifier[296,299] name="key"
          consequent[1]: ReturnStatement[304,317]
            argument: Identifier[311,316] name="value"
      body[2]: ReturnStatement[322,335]
        argument: Identifier[329,334] name="value"
  body[2]: ExpressionStatement[338,365]
    expression: AssignmentExpression[338,364] operator="="
      left: MemberExpression[338,355]
        object: Identifier[338,348] name="globalThis"
        property: Identifier[349,355] name="shadow"
      right: Identifier[358,364] name="shadow"
  body[3]: ExpressionStatement[366,427]
    expression: CallExpression[366,426]
      callee: MemberExpression[366,377]
        object: Identifier[366,373] name="console"
        property: Identifier[374,377] name="log"
      arguments[0]: CallExpression[378,385]
        callee: Identifier[378,382] name="pick"
        arguments: Literal[383,384] value=1 raw="1"
      arguments[1]: CallExpression[387,394]
        callee: Identifier[387,391] name="pick"
        arguments: Literal[392,393] value=2 raw="2"
      arguments[2]: CallExpression[396,403]
        callee: Identifier[396,400] name="pick"
        arguments: Literal[401,402] value=0 raw="0"
      arguments[3]: CallExpression[405,425]
        callee: MemberExpression[405,422]
          object: Identifier[405,415] name="globalThis"
          property: Identifier[416,422] name="shadow"
        arguments: Literal[423,424] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function pick(key) {
  var value;
  switch (key) {
    case 1:
      value = key + 10;
      break;
    case 2:
      value = key + 20;
      break;
    default:
      value = key + 30;
  }
  return value;
}
function shadow(key) {
  var value;
  switch (key) {
    case 1:
      value = key;
      break;
    default:
      let value = key;
      return value;
  }
  return value;
}
globalThis.shadow = shadow;
console.log(pick(1), pick(2), pick(0), globalThis.shadow(0));
```

## prints {"mode":"minify"}: code

```
function pick(key){var value;switch(key){case 1:value=key+10;break;case 2:value=key+20;break;default:value=key+30}return value}function shadow(key){var value;switch(key){case 1:value=key;break;default:let value=key;return value}return value}globalThis.shadow=shadow;console.log(pick(1),pick(2),pick(0),globalThis.shadow(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function pick(key){switch(key){case 1:var value=key+10;break;case 2:value=key+20;break;default:value=key+30}return value}function shadow(key){switch(key){case 1:value=key;break;default:let value=key;return value}}globalThis.shadow=shadow,console.log(pick(1),pick(2),pick(0),globalThis.shadow(0));
```

## prints {"mode":"copy"}: code

```
function pick(key) {
	var value;
	switch (key) {
		case 1:
			value = key + 10;
			break;
		case 2:
			value = key + 20;
			break;
		default:
			value = key + 30;
	}
	return value;
}
function shadow(key) {
	var value;
	switch (key) {
		case 1:
			value = key;
			break;
		default:
			let value = key;
			return value;
	}
	return value;
}
globalThis.shadow = shadow;
console.log(pick(1), pick(2), pick(0), globalThis.shadow(0));

```
