## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] return[44,50] name[51,56] ;[56,57] }[58,59] function[60,68] name[69,70] ([70,71] name[71,72] ,[72,73] name[74,75] )[75,76] {[77,78] name[80,85] ([85,86] string[86,89|87,88]="a" ,[89,90] name[91,94] ([94,95] name[95,96] )[96,97] ,[97,98] name[99,100] .[100,101] name[101,107] )[107,108] ;[108,109] name[111,116] ([116,117] num[117,118] ,[118,119] num[120,121] )[121,122] ;[122,123] return[125,131] name[132,137] ([137,138] name[138,141] ([141,142] name[142,143] )[143,144] )[144,145] ;[145,146] }[147,148] name[149,150] ([150,151] num[151,152] ,[152,153] [[154,155] num[155,156] ,[156,157] num[158,159] ][159,160] )[160,161] ;[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,12] name="log"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,59]
      body[0]: ExpressionStatement[23,42]
        expression: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
      body[1]: ReturnStatement[44,57]
        argument: Identifier[51,56] name="value"
  body[1]: FunctionDeclaration[60,148]
    id: Identifier[69,70] name="f"
    params[0]: Identifier[71,72] name="a"
    params[1]: Identifier[74,75] name="b"
    body: BlockStatement[77,148]
      body[0]: ExpressionStatement[80,109]
        expression: CallExpression[80,108]
          callee: Identifier[80,85] name="debug"
          arguments[0]: Literal[86,89] value="a" raw="\"a\""
          arguments[1]: CallExpression[91,97]
            callee: Identifier[91,94] name="log"
            arguments: Identifier[95,96] name="a"
          arguments[2]: MemberExpression[99,107]
            object: Identifier[99,100] name="b"
            property: Identifier[101,107] name="length"
      body[1]: ExpressionStatement[111,123]
        expression: CallExpression[111,122]
          callee: Identifier[111,116] name="debug"
          arguments[0]: Literal[117,118] value=1 raw="1"
          arguments[1]: Literal[120,121] value=2 raw="2"
      body[2]: ReturnStatement[125,146]
        argument: CallExpression[132,145]
          callee: Identifier[132,137] name="debug"
          arguments: CallExpression[138,144]
            callee: Identifier[138,141] name="log"
            arguments: Identifier[142,143] name="b"
  body[2]: ExpressionStatement[149,162]
    expression: CallExpression[149,161]
      callee: Identifier[149,150] name="f"
      arguments[0]: Literal[151,152] value=1 raw="1"
      arguments[1]: ArrayExpression[154,160]
        elements[0]: Literal[155,156] value=2 raw="2"
        elements[1]: Literal[158,159] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function log(value) {
  console.log(value);
  return value;
}
function f(a, b) {
  debug("a", log(a), b.length);
  debug(1, 2);
  return debug(log(b));
}
f(1, [2, 3]);
```

## prints {"mode":"minify"}: code

```
function log(value){console.log(value);return value}function f(a,b){debug("a",log(a),b.length);debug(1,2);return debug(log(b))}f(1,[2,3]);
```

## prints {"mode":"minify","compress":{"ecma":2020,"pure_funcs":["debug"]},"ecma":2020,"mangle":false}: code

```
function log(value){return console.log(value),value}function f(a,b){return log(a),b.length,debug(log(b))}f(1,[2,3]);
```

## prints {"mode":"copy"}: code

```
function log(value) {
	console.log(value);
	return value;
}
function f(a, b) {
	debug("a", log(a), b.length);
	debug(1, 2);
	return debug(log(b));
}
f(1, [2, 3]);

```
