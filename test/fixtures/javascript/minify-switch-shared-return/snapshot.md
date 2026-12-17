## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] switch[24,30] ([31,32] name[32,37] )[37,38] {[39,40] case[43,47] num[48,49] :[49,50] return[54,60] name[61,66] ;[66,67] default[70,77] :[77,78] name[82,89] .[89,90] name[90,93] ([93,94] string[94,103|95,102]="default" )[103,104] ;[104,105] }[107,108] return[110,116] name[117,122] ;[122,123] }[124,125] function[126,134] name[135,144] ([144,145] name[145,150] )[150,151] {[152,153] switch[155,161] ([162,163] name[163,168] )[168,169] {[170,171] case[174,178] num[179,180] :[180,181] return[185,191] num[192,193] ;[193,194] default[197,204] :[204,205] name[209,216] .[216,217] name[217,220] ([220,221] string[221,230|222,229]="default" )[230,231] ;[231,232] }[234,235] return[237,243] name[244,249] ;[249,250] }[251,252] function[253,261] name[262,269] ([269,270] name[270,275] )[275,276] {[277,278] switch[280,286] ([287,288] name[288,293] )[293,294] {[295,296] case[299,303] num[304,305] :[305,306] return[310,316] name[317,322] ;[322,323] default[326,333] :[333,334] name[338,343] =[344,345] num[346,347] ;[347,348] }[350,351] return[353,359] name[360,365] ;[365,366] }[367,368] name[369,376] .[376,377] name[377,380] ([380,381] name[381,385] ([385,386] num[386,387] )[387,388] ,[388,389] name[390,394] ([394,395] num[395,396] )[396,397] ,[397,398] name[399,408] ([408,409] num[409,410] )[410,411] ,[411,412] name[413,422] ([422,423] num[423,424] )[424,425] ,[425,426] name[427,434] ([434,435] num[435,436] )[436,437] ,[437,438] name[439,446] ([446,447] num[447,448] )[448,449] )[449,450] ;[450,451] end=452
```

## parses: tree

```
Program[0,452] sourceType="module"
  body[0]: FunctionDeclaration[0,125]
    id: Identifier[9,13] name="same"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,125]
      body[0]: SwitchStatement[24,108]
        discriminant: Identifier[32,37] name="value"
        cases[0]: SwitchCase[43,67]
          test: Literal[48,49] value=1 raw="1"
          consequent: ReturnStatement[54,67]
            argument: Identifier[61,66] name="value"
        cases[1]: SwitchCase[70,105]
          consequent: ExpressionStatement[82,105]
            expression: CallExpression[82,104]
              callee: MemberExpression[82,93]
                object: Identifier[82,89] name="console"
                property: Identifier[90,93] name="log"
              arguments: Literal[94,103] value="default" raw="\"default\""
      body[1]: ReturnStatement[110,123]
        argument: Identifier[117,122] name="value"
  body[1]: FunctionDeclaration[126,252]
    id: Identifier[135,144] name="different"
    params: Identifier[145,150] name="value"
    body: BlockStatement[152,252]
      body[0]: SwitchStatement[155,235]
        discriminant: Identifier[163,168] name="value"
        cases[0]: SwitchCase[174,194]
          test: Literal[179,180] value=1 raw="1"
          consequent: ReturnStatement[185,194]
            argument: Literal[192,193] value=2 raw="2"
        cases[1]: SwitchCase[197,232]
          consequent: ExpressionStatement[209,232]
            expression: CallExpression[209,231]
              callee: MemberExpression[209,220]
                object: Identifier[209,216] name="console"
                property: Identifier[217,220] name="log"
              arguments: Literal[221,230] value="default" raw="\"default\""
      body[1]: ReturnStatement[237,250]
        argument: Identifier[244,249] name="value"
  body[2]: FunctionDeclaration[253,368]
    id: Identifier[262,269] name="changes"
    params: Identifier[270,275] name="value"
    body: BlockStatement[277,368]
      body[0]: SwitchStatement[280,351]
        discriminant: Identifier[288,293] name="value"
        cases[0]: SwitchCase[299,323]
          test: Literal[304,305] value=1 raw="1"
          consequent: ReturnStatement[310,323]
            argument: Identifier[317,322] name="value"
        cases[1]: SwitchCase[326,348]
          consequent: ExpressionStatement[338,348]
            expression: AssignmentExpression[338,347] operator="="
              left: Identifier[338,343] name="value"
              right: Literal[346,347] value=4 raw="4"
      body[1]: ReturnStatement[353,366]
        argument: Identifier[360,365] name="value"
  body[3]: ExpressionStatement[369,451]
    expression: CallExpression[369,450]
      callee: MemberExpression[369,380]
        object: Identifier[369,376] name="console"
        property: Identifier[377,380] name="log"
      arguments[0]: CallExpression[381,388]
        callee: Identifier[381,385] name="same"
        arguments: Literal[386,387] value=1 raw="1"
      arguments[1]: CallExpression[390,397]
        callee: Identifier[390,394] name="same"
        arguments: Literal[395,396] value=3 raw="3"
      arguments[2]: CallExpression[399,411]
        callee: Identifier[399,408] name="different"
        arguments: Literal[409,410] value=1 raw="1"
      arguments[3]: CallExpression[413,425]
        callee: Identifier[413,422] name="different"
        arguments: Literal[423,424] value=3 raw="3"
      arguments[4]: CallExpression[427,437]
        callee: Identifier[427,434] name="changes"
        arguments: Literal[435,436] value=1 raw="1"
      arguments[5]: CallExpression[439,449]
        callee: Identifier[439,446] name="changes"
        arguments: Literal[447,448] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function same(value) {
  switch (value) {
    case 1:
    return value;
    default:
    console.log("default");
  }
  return value;
}
function different(value) {
  switch (value) {
    case 1:
    return 2;
    default:
    console.log("default");
  }
  return value;
}
function changes(value) {
  switch (value) {
    case 1:
    return value;
    default:
    value = 4;
  }
  return value;
}
console.log(
  same(1),
  same(3),
  different(1),
  different(3),
  changes(1),
  changes(3)
);
```

## prints {"mode":"minify"}: code

```
function same(value){switch(value){case 1:return value;default:console.log("default")}return value}function different(value){switch(value){case 1:return 2;default:console.log("default")}return value}function changes(value){switch(value){case 1:return value;default:value=4}return value}console.log(same(1),same(3),different(1),different(3),changes(1),changes(3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function same(value){value===1||console.log("default");return value}function different(value){if(value===1)return 2;console.log("default");return value}function changes(value){if(value!==1)value=4;return value}console.log(same(1),same(3),different(1),different(3),changes(1),changes(3));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function same(e){e===1||console.log("default");return e}function different(e){if(e===1)return 2;console.log("default");return e}function changes(e){if(e!==1)e=4;return e}console.log(same(1),same(3),different(1),different(3),changes(1),changes(3));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function same(value){value===1||console.log("default");return value}function different(value){if(value===1)return 2;console.log("default");return value}function changes(value){if(value!==1)value=4;return value}console.log(same(1),same(3),different(1),different(3),changes(1),changes(3));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){e===1||console.log("default");return e}function a(e){if(e===1)return 2;console.log("default");return e}function u(e){if(e!==1)e=4;return e}console.log(e(1),e(3),a(1),a(3),u(1),u(3));
```

## prints {"mode":"copy"}: code

```
function same(value) {
	switch (value) {
		case 1:
			return value;
		default:
			console.log("default");
	}
	return value;
}
function different(value) {
	switch (value) {
		case 1:
			return 2;
		default:
			console.log("default");
	}
	return value;
}
function changes(value) {
	switch (value) {
		case 1:
			return value;
		default:
			value = 4;
	}
	return value;
}
console.log(same(1), same(3), different(1), different(3), changes(1), changes(3));

```
