## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] }[17,18] function[19,27] name[28,33] ([33,34] name[34,35] )[35,36] {[37,38] if[40,42] ([43,44] name[44,45] )[45,46] return[47,53] num[54,55] ;[55,56] return[58,64] name[65,69] ([69,70] )[70,71] ?[72,73] num[74,75] :[76,77] num[78,79] ;[79,80] }[81,82] function[83,91] name[92,98] ([98,99] name[99,100] )[100,101] {[102,103] if[105,107] ([108,109] name[109,110] )[110,111] return[112,118] name[119,123] ([123,124] )[124,125] ?[126,127] num[128,129] :[130,131] num[132,133] ;[133,134] return[136,142] num[143,144] ;[144,145] }[146,147] name[148,155] .[155,156] name[156,159] ([159,160] name[160,165] ([165,166] num[166,167] )[167,168] ,[168,169] name[170,175] ([175,176] num[176,177] )[177,178] ,[178,179] name[180,186] ([186,187] num[187,188] )[188,189] ,[189,190] name[191,197] ([197,198] num[198,199] )[199,200] )[200,201] ;[201,202] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: FunctionDeclaration[0,18]
    id: Identifier[9,13] name="noop"
    body: BlockStatement[16,18]
  body[1]: FunctionDeclaration[19,82]
    id: Identifier[28,33] name="first"
    params: Identifier[34,35] name="t"
    body: BlockStatement[37,82]
      body[0]: IfStatement[40,56]
        test: Identifier[44,45] name="t"
        consequent: ReturnStatement[47,56]
          argument: Literal[54,55] value=1 raw="1"
      body[1]: ReturnStatement[58,80]
        argument: ConditionalExpression[65,79]
          test: CallExpression[65,71]
            callee: Identifier[65,69] name="noop"
          consequent: Literal[74,75] value=2 raw="2"
          alternate: Literal[78,79] value=2 raw="2"
  body[2]: FunctionDeclaration[83,147]
    id: Identifier[92,98] name="second"
    params: Identifier[99,100] name="t"
    body: BlockStatement[102,147]
      body[0]: IfStatement[105,134]
        test: Identifier[109,110] name="t"
        consequent: ReturnStatement[112,134]
          argument: ConditionalExpression[119,133]
            test: CallExpression[119,125]
              callee: Identifier[119,123] name="noop"
            consequent: Literal[128,129] value=3 raw="3"
            alternate: Literal[132,133] value=3 raw="3"
      body[1]: ReturnStatement[136,145]
        argument: Literal[143,144] value=4 raw="4"
  body[3]: ExpressionStatement[148,202]
    expression: CallExpression[148,201]
      callee: MemberExpression[148,159]
        object: Identifier[148,155] name="console"
        property: Identifier[156,159] name="log"
      arguments[0]: CallExpression[160,168]
        callee: Identifier[160,165] name="first"
        arguments: Literal[166,167] value=1 raw="1"
      arguments[1]: CallExpression[170,178]
        callee: Identifier[170,175] name="first"
        arguments: Literal[176,177] value=0 raw="0"
      arguments[2]: CallExpression[180,189]
        callee: Identifier[180,186] name="second"
        arguments: Literal[187,188] value=1 raw="1"
      arguments[3]: CallExpression[191,200]
        callee: Identifier[191,197] name="second"
        arguments: Literal[198,199] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function noop() {}
function first(t) {
  if (t) return 1;
  return noop() ? 2 : 2;
}
function second(t) {
  if (t) return noop() ? 3 : 3;
  return 4;
}
console.log(first(1), first(0), second(1), second(0));
```

## prints {"mode":"minify"}: code

```
function noop(){}function first(t){if(t)return 1;return noop()?2:2}function second(t){if(t)return noop()?3:3;return 4}console.log(first(1),first(0),second(1),second(0));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function noop(){}function first(n){return n?1:(noop(),2)}function second(n){return n?(noop(),3):4}console.log(first(1),first(0),second(1),second(0));
```

## prints {"mode":"copy"}: code

```
function noop() {}
function first(t) {
	if (t) return 1;
	return noop() ? 2 : 2;
}
function second(t) {
	if (t) return noop() ? 3 : 3;
	return 4;
}
console.log(first(1), first(0), second(1), second(0));

```
