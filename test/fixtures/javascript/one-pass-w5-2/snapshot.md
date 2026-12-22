## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] name[13,18] )[18,19] =>[20,22] name[23,30] .[30,31] name[31,34] ([34,35] string[35,40|36,39]="log" ,[40,41] name[42,47] )[47,48] ;[48,49] const[50,55] name[56,64] =[65,66] ([67,68] name[68,73] )[73,74] =>[75,77] {[78,79] name[81,84] ([84,85] name[85,90] )[90,91] ;[91,92] if[94,96] ([97,98] name[98,103] )[103,104] return[105,111] num[112,113] ;[113,114] return[116,122] num[123,124] ;[124,125] }[126,127] ;[127,128] const[129,134] name[135,142] =[143,144] ([145,146] name[146,151] )[151,152] =>[153,155] {[156,157] name[159,162] ([162,163] name[163,168] )[168,169] ;[169,170] if[172,174] ([175,176] name[176,181] </>/<=/>=[182,183] num[184,185] )[185,186] name[187,190] ([190,191] name[191,196] )[196,197] ;[197,198] else[200,204] name[205,208] ([208,209] +/-[209,210] name[210,215] )[215,216] ;[216,217] if[219,221] ([222,223] name[223,228] )[228,229] return[230,236] num[237,238] ;[238,239] else[241,245] if[246,248] ([249,250] name[250,255] ==/!=/===/!==[256,259] num[260,261] )[261,262] return[263,269] num[270,271] ;[271,272] else[274,278] return[279,285] num[286,287] ;[287,288] }[289,290] ;[290,291] const[292,297] name[298,307] =[308,309] ([310,311] name[311,316] )[316,317] =>[318,320] {[321,322] ([324,325] {[325,326] }[326,327] )[327,328] .[328,329] name[329,330] =[331,332] name[333,338] ;[338,339] if[341,343] ([344,345] name[345,350] )[350,351] return[352,358] num[359,360] ;[360,361] return[363,369] num[370,371] ;[371,372] }[373,374] ;[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,396] ([396,397] num[397,398] )[398,399] ,[399,400] name[401,409] ([409,410] num[410,411] )[411,412] ,[412,413] name[414,421] ([421,422] num[422,423] )[423,424] ,[424,425] name[426,433] ([433,434] num[434,435] )[435,436] ,[436,437] name[438,447] ([447,448] num[448,449] )[449,450] )[450,451] ;[451,452] end=453
```

## parses: tree

```
Program[0,453] sourceType="module"
  body[0]: VariableDeclaration[0,49] kind="const"
    declarations: VariableDeclarator[6,48]
      id: Identifier[6,9] name="log"
      init: ArrowFunctionExpression[12,48] expression
        params: Identifier[13,18] name="value"
        body: CallExpression[23,48]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments[0]: Literal[35,40] value="log" raw="\"log\""
          arguments[1]: Identifier[42,47] name="value"
  body[1]: VariableDeclaration[50,128] kind="const"
    declarations: VariableDeclarator[56,127]
      id: Identifier[56,64] name="sequence"
      init: ArrowFunctionExpression[67,127]
        params: Identifier[68,73] name="value"
        body: BlockStatement[78,127]
          body[0]: ExpressionStatement[81,92]
            expression: CallExpression[81,91]
              callee: Identifier[81,84] name="log"
              arguments: Identifier[85,90] name="value"
          body[1]: IfStatement[94,114]
            test: Identifier[98,103] name="value"
            consequent: ReturnStatement[105,114]
              argument: Literal[112,113] value=1 raw="1"
          body[2]: ReturnStatement[116,125]
            argument: Literal[123,124] value=2 raw="2"
  body[2]: VariableDeclaration[129,291] kind="const"
    declarations: VariableDeclarator[135,290]
      id: Identifier[135,142] name="several"
      init: ArrowFunctionExpression[145,290]
        params: Identifier[146,151] name="value"
        body: BlockStatement[156,290]
          body[0]: ExpressionStatement[159,170]
            expression: CallExpression[159,169]
              callee: Identifier[159,162] name="log"
              arguments: Identifier[163,168] name="value"
          body[1]: IfStatement[172,217]
            test: BinaryExpression[176,185] operator=">"
              left: Identifier[176,181] name="value"
              right: Literal[184,185] value=1 raw="1"
            consequent: ExpressionStatement[187,198]
              expression: CallExpression[187,197]
                callee: Identifier[187,190] name="log"
                arguments: Identifier[191,196] name="value"
            alternate: ExpressionStatement[205,217]
              expression: CallExpression[205,216]
                callee: Identifier[205,208] name="log"
                arguments: UnaryExpression[209,215] prefix operator="-"
                  argument: Identifier[210,215] name="value"
          body[2]: IfStatement[219,288]
            test: Identifier[223,228] name="value"
            consequent: ReturnStatement[230,239]
              argument: Literal[237,238] value=1 raw="1"
            alternate: IfStatement[246,288]
              test: BinaryExpression[250,261] operator="==="
                left: Identifier[250,255] name="value"
                right: Literal[260,261] value=0 raw="0"
              consequent: ReturnStatement[263,272]
                argument: Literal[270,271] value=0 raw="0"
              alternate: ReturnStatement[279,288]
                argument: Literal[286,287] value=2 raw="2"
  body[3]: VariableDeclaration[292,375] kind="const"
    declarations: VariableDeclarator[298,374]
      id: Identifier[298,307] name="ambiguous"
      init: ArrowFunctionExpression[310,374]
        params: Identifier[311,316] name="value"
        body: BlockStatement[321,374]
          body[0]: ExpressionStatement[324,339]
            expression: AssignmentExpression[324,338] operator="="
              left: MemberExpression[324,330]
                object: ObjectExpression[325,327]
                property: Identifier[329,330] name="a"
              right: Identifier[333,338] name="value"
          body[1]: IfStatement[341,361]
            test: Identifier[345,350] name="value"
            consequent: ReturnStatement[352,361]
              argument: Literal[359,360] value=1 raw="1"
          body[2]: ReturnStatement[363,372]
            argument: Literal[370,371] value=2 raw="2"
  body[4]: ExpressionStatement[376,452]
    expression: CallExpression[376,451]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments[0]: CallExpression[388,399]
        callee: Identifier[388,396] name="sequence"
        arguments: Literal[397,398] value=1 raw="1"
      arguments[1]: CallExpression[401,412]
        callee: Identifier[401,409] name="sequence"
        arguments: Literal[410,411] value=0 raw="0"
      arguments[2]: CallExpression[414,424]
        callee: Identifier[414,421] name="several"
        arguments: Literal[422,423] value=2 raw="2"
      arguments[3]: CallExpression[426,436]
        callee: Identifier[426,433] name="several"
        arguments: Literal[434,435] value=0 raw="0"
      arguments[4]: CallExpression[438,450]
        callee: Identifier[438,447] name="ambiguous"
        arguments: Literal[448,449] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const log = (value) => console.log("log", value);
const sequence = (value) => {
  log(value);
  if (value) return 1;
  return 2;
};
const several = (value) => {
  log(value);
  if (value > 1) log(value); else log(-value);
  if (value) return 1; else if (value === 0) return 0; else return 2;
};
const ambiguous = (value) => {
  ({}).a = value;
  if (value) return 1;
  return 2;
};
console.log(sequence(1), sequence(0), several(2), several(0), ambiguous(1));
```

## prints {"mode":"minify"}: code

```
const log=value=>console.log("log",value);const sequence=value=>{log(value);if(value)return 1;return 2};const several=value=>{log(value);if(value>1)log(value);else log(-value);if(value)return 1;else if(value===0)return 0;else return 2};const ambiguous=value=>{({}).a=value;if(value)return 1;return 2};console.log(sequence(1),sequence(0),several(2),several(0),ambiguous(1));
```

## prints {"mode":"copy"}: code

```
const log = (value) => console.log("log", value);
const sequence = (value) => {
	log(value);
	if (value) return 1;
	return 2;
};
const several = (value) => {
	log(value);
	if (value > 1) log(value);
	else log(-value);
	if (value) return 1;
	else if (value === 0) return 0;
	else return 2;
};
const ambiguous = (value) => {
	({}).a = value;
	if (value) return 1;
	return 2;
};
console.log(sequence(1), sequence(0), several(2), several(0), ambiguous(1));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=value=>console.log("log",value),sequence=value=>(log(value),value?1:2),several=value=>(log(value),value>1?log(value):log(-value),value?1:value===0?0:2),ambiguous=value=>value?1:2;console.log(sequence(1),sequence(0),several(2),several(0),ambiguous(1));
```
