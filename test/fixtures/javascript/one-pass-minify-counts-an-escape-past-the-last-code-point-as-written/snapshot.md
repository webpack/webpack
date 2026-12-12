## tokenizes: tokens

```
comment[0,69|2,69|0,2]// function[70,78] name[79,84] ([84,85] name[85,93] )[93,94] {[95,96] var[98,101] name[102,107] =[108,109] name[110,118] +/-[119,120] num[121,122] ;[122,123] return[125,131] name[132,137] ;[137,138] }[139,140] name[141,148] .[148,149] name[149,152] ([152,153] name[153,158] ([158,159] num[159,160] )[160,161] )[161,162] ;[162,163] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body[0]: FunctionDeclaration[70,140]
    id: Identifier[79,84] name="outer"
    params: Identifier[85,93] name="argument"
    body: BlockStatement[95,140]
      body[0]: VariableDeclaration[98,123] kind="var"
        declarations: VariableDeclarator[102,122]
          id: Identifier[102,107] name="value"
          init: BinaryExpression[110,122] operator="+"
            left: Identifier[110,118] name="argument"
            right: Literal[121,122] value=1 raw="1"
      body[1]: ReturnStatement[125,138]
        argument: Identifier[132,137] name="value"
  body[1]: ExpressionStatement[141,163]
    expression: CallExpression[141,162]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments: CallExpression[153,161]
        callee: Identifier[153,158] name="outer"
        arguments: Literal[159,160] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function outer(argument) {
  var value = argument + 1;
  return value;
}
console.log(outer(1));
```

## prints {"mode":"minify"}: code

```
function outer(argument){var value=argument+1;return value}console.log(outer(1));
```

## prints {"mode":"copy"}: code

```
// \u{110000} names no code point, so the counter reads it as written
function outer(argument) {
	var value = argument + 1;
	return value;
}
console.log(outer(1));

```
