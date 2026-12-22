## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] [[16,17] num[17,18] ][18,19] =[20,21] num[22,23] ;[23,24] function[25,33] name[34,37] ([37,38] )[38,39] {[40,41] name[43,50] .[50,51] name[51,54] ([54,55] name[55,64] .[64,65] name[65,71] ,[71,72] name[73,82] [[82,83] num[83,84] ][84,85] )[85,86] ;[86,87] }[88,89] function[90,98] name[99,105] ([105,106] )[106,107] {[108,109] return[111,117] [[118,119] num[119,120] ,[120,121] num[122,123] ][123,124] ;[124,125] }[126,127] name[128,131] ([131,132] ...[132,135] [[135,136] ...[136,139] [[139,140] num[140,141] ,[141,142] num[143,144] ][144,145] ,[145,146] ,[147,148] ][148,149] )[149,150] ;[150,151] name[152,155] ([155,156] ...[156,159] [[159,160] ...[160,163] name[163,169] ([169,170] )[170,171] ,[171,172] ,[173,174] ][174,175] )[175,176] ;[176,177] new[178,181] name[182,185] ([185,186] ...[186,189] [[189,190] ...[190,193] [[193,194] num[194,195] ,[195,196] num[197,198] ][198,199] ,[199,200] ,[201,202] ][202,203] )[203,204] ;[204,205] name[206,209] ([209,210] ...[210,213] [[213,214] ,[214,215] num[216,217] ,[217,218] ,[219,220] ][220,221] )[221,222] ;[222,223] delete[224,230] name[231,237] .[237,238] name[238,247] [[247,248] num[248,249] ][249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,23] operator="="
      left: MemberExpression[0,19] computed
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Literal[17,18] value=2 raw="2"
      right: Literal[22,23] value=7 raw="7"
  body[1]: FunctionDeclaration[25,89]
    id: Identifier[34,37] name="foo"
    body: BlockStatement[40,89]
      body: ExpressionStatement[43,87]
        expression: CallExpression[43,86]
          callee: MemberExpression[43,54]
            object: Identifier[43,50] name="console"
            property: Identifier[51,54] name="log"
          arguments[0]: MemberExpression[55,71]
            object: Identifier[55,64] name="arguments"
            property: Identifier[65,71] name="length"
          arguments[1]: MemberExpression[73,85] computed
            object: Identifier[73,82] name="arguments"
            property: Literal[83,84] value=2 raw="2"
  body[2]: FunctionDeclaration[90,127]
    id: Identifier[99,105] name="values"
    body: BlockStatement[108,127]
      body: ReturnStatement[111,125]
        argument: ArrayExpression[118,124]
          elements[0]: Literal[119,120] value=1 raw="1"
          elements[1]: Literal[122,123] value=2 raw="2"
  body[3]: ExpressionStatement[128,151]
    expression: CallExpression[128,150]
      callee: Identifier[128,131] name="foo"
      arguments: SpreadElement[132,149]
        argument: ArrayExpression[135,149]
          elements[0]: SpreadElement[136,145]
            argument: ArrayExpression[139,145]
              elements[0]: Literal[140,141] value=1 raw="1"
              elements[1]: Literal[143,144] value=2 raw="2"
          elements[1]: null
  body[4]: ExpressionStatement[152,177]
    expression: CallExpression[152,176]
      callee: Identifier[152,155] name="foo"
      arguments: SpreadElement[156,175]
        argument: ArrayExpression[159,175]
          elements[0]: SpreadElement[160,171]
            argument: CallExpression[163,171]
              callee: Identifier[163,169] name="values"
          elements[1]: null
  body[5]: ExpressionStatement[178,205]
    expression: NewExpression[178,204]
      callee: Identifier[182,185] name="foo"
      arguments: SpreadElement[186,203]
        argument: ArrayExpression[189,203]
          elements[0]: SpreadElement[190,199]
            argument: ArrayExpression[193,199]
              elements[0]: Literal[194,195] value=1 raw="1"
              elements[1]: Literal[197,198] value=2 raw="2"
          elements[1]: null
  body[6]: ExpressionStatement[206,223]
    expression: CallExpression[206,222]
      callee: Identifier[206,209] name="foo"
      arguments: SpreadElement[210,221]
        argument: ArrayExpression[213,221]
          elements[0]: null
          elements[1]: Literal[216,217] value=1 raw="1"
          elements[2]: null
  body[7]: ExpressionStatement[224,251]
    expression: UnaryExpression[224,250] prefix operator="delete"
      argument: MemberExpression[231,250] computed
        object: MemberExpression[231,247]
          object: Identifier[231,237] name="Object"
          property: Identifier[238,247] name="prototype"
        property: Literal[248,249] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
Object.prototype[2] = 7;
function foo() {
  console.log(arguments.length, arguments[2]);
}
function values() {
  return [1, 2];
}
foo(...[...[1, 2], ,]);
foo(...[...values(), ,]);
new foo(...[...[1, 2], ,]);
foo(...[, 1, ,]);
delete Object.prototype[2];
```

## prints {"mode":"minify"}: code

```
Object.prototype[2]=7;function foo(){console.log(arguments.length,arguments[2])}function values(){return[1,2]}foo(...[...[1,2],,]);foo(...[...values(),,]);new foo(...[...[1,2],,]);foo(...[,1,,]);delete Object.prototype[2];
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
Object.prototype[2]=7;function foo(){console.log(arguments.length,arguments[2])}function values(){return[1,2]}foo(...[1,2,,]),foo(...[...values(),,]),new foo(...[1,2,,]),foo(...[,1,,]),delete Object.prototype[2];
```

## prints {"mode":"copy"}: code

```
Object.prototype[2] = 7;
function foo() {
	console.log(arguments.length, arguments[2]);
}
function values() {
	return [1, 2];
}
foo(...[...[1, 2], ,]);
foo(...[...values(), ,]);
new foo(...[...[1, 2], ,]);
foo(...[, 1, ,]);
delete Object.prototype[2];

```
