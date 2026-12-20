## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] ,[17,18] name[19,24] )[24,25] {[26,27] return[29,35] name[36,40] ?[41,42] name[43,48] :[49,50] false[51,56] ;[56,57] }[58,59] function[60,68] name[69,71] ([71,72] name[72,76] ,[76,77] name[78,83] )[83,84] {[85,86] return[88,94] name[95,99] ?[100,101] true[102,106] :[107,108] name[109,114] ;[114,115] }[116,117] name[118,125] .[125,126] name[126,129] ([129,130] name[130,133] ([133,134] num[134,135] ,[135,136] string[137,140|138,139]="a" )[140,141] ,[141,142] name[143,146] ([146,147] string[147,152|148,151]="yes" ,[152,153] string[154,157|155,156]="b" )[157,158] ,[158,159] name[160,162] ([162,163] string[163,168|164,167]="yes" ,[168,169] string[170,173|171,172]="c" )[173,174] ,[174,175] name[176,178] ([178,179] num[179,180] ,[180,181] string[182,185|183,184]="d" )[185,186] )[186,187] ;[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,12] name="and"
    params[0]: Identifier[13,17] name="test"
    params[1]: Identifier[19,24] name="value"
    body: BlockStatement[26,59]
      body: ReturnStatement[29,57]
        argument: ConditionalExpression[36,56]
          test: Identifier[36,40] name="test"
          consequent: Identifier[43,48] name="value"
          alternate: Literal[51,56] value=false raw="false"
  body[1]: FunctionDeclaration[60,117]
    id: Identifier[69,71] name="or"
    params[0]: Identifier[72,76] name="test"
    params[1]: Identifier[78,83] name="value"
    body: BlockStatement[85,117]
      body: ReturnStatement[88,115]
        argument: ConditionalExpression[95,114]
          test: Identifier[95,99] name="test"
          consequent: Literal[102,106] value=true raw="true"
          alternate: Identifier[109,114] name="value"
  body[2]: ExpressionStatement[118,188]
    expression: CallExpression[118,187]
      callee: MemberExpression[118,129]
        object: Identifier[118,125] name="console"
        property: Identifier[126,129] name="log"
      arguments[0]: CallExpression[130,141]
        callee: Identifier[130,133] name="and"
        arguments[0]: Literal[134,135] value=0 raw="0"
        arguments[1]: Literal[137,140] value="a" raw="\"a\""
      arguments[1]: CallExpression[143,158]
        callee: Identifier[143,146] name="and"
        arguments[0]: Literal[147,152] value="yes" raw="\"yes\""
        arguments[1]: Literal[154,157] value="b" raw="\"b\""
      arguments[2]: CallExpression[160,174]
        callee: Identifier[160,162] name="or"
        arguments[0]: Literal[163,168] value="yes" raw="\"yes\""
        arguments[1]: Literal[170,173] value="c" raw="\"c\""
      arguments[3]: CallExpression[176,186]
        callee: Identifier[176,178] name="or"
        arguments[0]: Literal[179,180] value=0 raw="0"
        arguments[1]: Literal[182,185] value="d" raw="\"d\""
```

## prints {"mode":"beautify"}: code

```
function and(test, value) {
  return test ? value : false;
}
function or(test, value) {
  return test ? true : value;
}
console.log(and(0, "a"), and("yes", "b"), or("yes", "c"), or(0, "d"));
```

## prints {"mode":"minify"}: code

```
function and(test,value){return test?value:false}function or(test,value){return test?true:value}console.log(and(0,"a"),and("yes","b"),or("yes","c"),or(0,"d"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function and(test,value){return!!test&&value}function or(test,value){return!!test||value}console.log(and(0,"a"),and("yes","b"),or("yes","c"),or(0,"d"));
```

## prints {"mode":"minify","compress":{"booleans":false},"mangle":false}: code

```
function and(test,value){return!!test&&value}function or(test,value){return!!test||value}console.log(and(0,"a"),and("yes","b"),or("yes","c"),or(0,"d"));
```

## prints {"mode":"copy"}: code

```
function and(test, value) {
	return test ? value : false;
}
function or(test, value) {
	return test ? true : value;
}
console.log(and(0, "a"), and("yes", "b"), or("yes", "c"), or(0, "d"));

```
