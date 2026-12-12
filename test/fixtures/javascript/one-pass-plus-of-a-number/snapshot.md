## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] return[25,31] +/-[32,33] +/-[34,35] name[35,40] ;[40,41] }[42,43] function[44,52] name[53,60] ([60,61] name[61,66] ,[66,67] name[68,73] )[73,74] {[75,76] return[78,84] name[85,90] *[91,92] +/-[93,94] ([94,95] name[95,100] |[101,102] num[103,104] )[104,105] ;[105,106] }[107,108] function[109,117] name[118,126] ([126,127] name[127,132] )[132,133] {[134,135] return[137,143] +/-[144,145] ([145,146] name[146,151] <</>>/>>>[152,155] num[156,157] )[157,158] +/-[159,160] num[161,162] ;[162,163] }[164,165] function[166,174] name[175,183] ([183,184] name[184,189] )[189,190] {[191,192] return[194,200] +/-[201,202] ([202,203] name[203,208] |[209,210] num[211,212] )[212,213] ;[213,214] }[215,216] function[217,225] name[226,229] ([229,230] name[230,235] )[235,236] {[237,238] try[240,243] {[244,245] return[248,254] +/-[255,256] +/-[257,258] name[258,263] ;[263,264] }[266,267] catch[268,273] ([274,275] name[275,280] )[280,281] {[282,283] return[286,292] name[293,298] .[298,299] name[299,303] ;[303,304] }[306,307] }[308,309] name[310,317] .[317,318] name[318,321] ([321,322] name[324,329] ([329,330] string[330,333|331,332]="4" )[333,334] ,[334,335] name[337,342] ([342,343] null[343,347] )[347,348] ,[348,349] name[351,358] ([358,359] num[359,362] ,[362,363] num[364,365] )[365,366] ,[366,367] name[369,377] ([377,378] +/-[378,379] num[379,380] )[380,381] ,[381,382] name[384,392] ([392,393] num[393,396] )[396,397] ,[397,398] name[400,403] ([403,404] num[404,406]=1n )[406,407] ,[407,408] `[410,411] template[411,411] ${[411,413] +/-[413,414] +/-[415,416] string[416,419|417,418]="8" }[419,420] template[420,420] `[420,421] )[422,423] ;[423,424] end=425
```

## parses: tree

```
Program[0,425] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,14] name="twice"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,43]
      body: ReturnStatement[25,41]
        argument: UnaryExpression[32,40] prefix operator="+"
          argument: UnaryExpression[34,40] prefix operator="+"
            argument: Identifier[35,40] name="value"
  body[1]: FunctionDeclaration[44,108]
    id: Identifier[53,60] name="bitwise"
    params[0]: Identifier[61,66] name="value"
    params[1]: Identifier[68,73] name="scale"
    body: BlockStatement[75,108]
      body: ReturnStatement[78,106]
        argument: BinaryExpression[85,105] operator="*"
          left: Identifier[85,90] name="scale"
          right: UnaryExpression[93,105] prefix operator="+"
            argument: BinaryExpression[95,104] operator="|"
              left: Identifier[95,100] name="value"
              right: Literal[103,104] value=0 raw="0"
  body[2]: FunctionDeclaration[109,165]
    id: Identifier[118,126] name="unsigned"
    params: Identifier[127,132] name="value"
    body: BlockStatement[134,165]
      body: ReturnStatement[137,163]
        argument: BinaryExpression[144,162] operator="+"
          left: UnaryExpression[144,158] prefix operator="+"
            argument: BinaryExpression[146,157] operator=">>>"
              left: Identifier[146,151] name="value"
              right: Literal[156,157] value=0 raw="0"
          right: Literal[161,162] value=1 raw="1"
  body[3]: FunctionDeclaration[166,216]
    id: Identifier[175,183] name="returned"
    params: Identifier[184,189] name="value"
    body: BlockStatement[191,216]
      body: ReturnStatement[194,214]
        argument: UnaryExpression[201,213] prefix operator="+"
          argument: BinaryExpression[203,212] operator="|"
            left: Identifier[203,208] name="value"
            right: Literal[211,212] value=0 raw="0"
  body[4]: FunctionDeclaration[217,309]
    id: Identifier[226,229] name="big"
    params: Identifier[230,235] name="value"
    body: BlockStatement[237,309]
      body: TryStatement[240,307]
        block: BlockStatement[244,267]
          body: ReturnStatement[248,264]
            argument: UnaryExpression[255,263] prefix operator="+"
              argument: UnaryExpression[257,263] prefix operator="+"
                argument: Identifier[258,263] name="value"
        handler: CatchClause[268,307]
          param: Identifier[275,280] name="error"
          body: BlockStatement[282,307]
            body: ReturnStatement[286,304]
              argument: MemberExpression[293,303]
                object: Identifier[293,298] name="error"
                property: Identifier[299,303] name="name"
  body[5]: ExpressionStatement[310,424]
    expression: CallExpression[310,423]
      callee: MemberExpression[310,321]
        object: Identifier[310,317] name="console"
        property: Identifier[318,321] name="log"
      arguments[0]: CallExpression[324,334]
        callee: Identifier[324,329] name="twice"
        arguments: Literal[330,333] value="4" raw="\"4\""
      arguments[1]: CallExpression[337,348]
        callee: Identifier[337,342] name="twice"
        arguments: Literal[343,347] raw="null"
      arguments[2]: CallExpression[351,366]
        callee: Identifier[351,358] name="bitwise"
        arguments[0]: Literal[359,362] value=2.5 raw="2.5"
        arguments[1]: Literal[364,365] value=3 raw="3"
      arguments[3]: CallExpression[369,381]
        callee: Identifier[369,377] name="unsigned"
        arguments: UnaryExpression[378,380] prefix operator="-"
          argument: Literal[379,380] value=1 raw="1"
      arguments[4]: CallExpression[384,397]
        callee: Identifier[384,392] name="returned"
        arguments: Literal[393,396] value=7.5 raw="7.5"
      arguments[5]: CallExpression[400,407]
        callee: Identifier[400,403] name="big"
        arguments: Literal[404,406] value=1n raw="1n"
      arguments[6]: TemplateLiteral[410,421]
        quasis[0]: TemplateElement[411,411] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[420,420] value={"raw":"","cooked":""} tail
        expressions: UnaryExpression[413,419] prefix operator="+"
          argument: UnaryExpression[415,419] prefix operator="+"
            argument: Literal[416,419] value="8" raw="\"8\""
```

## prints {"mode":"beautify"}: code

```
function twice(value) {
  return + +value;
}
function bitwise(value, scale) {
  return scale * +(value | 0);
}
function unsigned(value) {
  return +(value >>> 0) + 1;
}
function returned(value) {
  return +(value | 0);
}
function big(value) {
  try {
    return + +value;
  } catch (error) {
    return error.name;
  }
}
console.log(
  twice("4"),
  twice(null),
  bitwise(2.5, 3),
  unsigned(-1),
  returned(7.5),
  big(1n),
  `${+ +"8"}`
);
```

## prints {"mode":"minify"}: code

```
function twice(value){return+ +value}function bitwise(value,scale){return scale*+(value|0)}function unsigned(value){return+(value>>>0)+1}function returned(value){return+(value|0)}function big(value){try{return+ +value}catch(error){return error.name}}console.log(twice("4"),twice(null),bitwise(2.5,3),unsigned(-1),returned(7.5),big(1n),`${+ +"8"}`);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function twice(value){return+value}function bitwise(value,scale){return scale*(value|0)}function unsigned(value){return(value>>>0)+1}function returned(value){return+(value|0)}function big(value){try{return+value}catch(error){return error.name}}console.log(twice("4"),twice(null),bitwise(2.5,3),unsigned(-1),returned(7.5),big(1n),"8");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function twice(e){return+e}function bitwise(e,n){return n*(e|0)}function unsigned(e){return(e>>>0)+1}function returned(e){return+(e|0)}function big(e){try{return+e}catch(e){return e.name}}console.log(twice("4"),twice(null),bitwise(2.5,3),unsigned(-1),returned(7.5),big(1n),"8");
```

## prints {"mode":"copy"}: code

```
function twice(value) {
	return + +value;
}
function bitwise(value, scale) {
	return scale * +(value | 0);
}
function unsigned(value) {
	return +(value >>> 0) + 1;
}
function returned(value) {
	return +(value | 0);
}
function big(value) {
	try {
		return + +value;
	} catch (error) {
		return error.name;
	}
}
console.log(
	twice("4"),
	twice(null),
	bitwise(2.5, 3),
	unsigned(-1),
	returned(7.5),
	big(1n),
	`${+ +"8"}`
);

```
