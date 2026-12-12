## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] name[26,31] =[32,33] name[34,38] .[38,39] name[39,42] ([42,43] name[43,48] ,[48,49] num[50,51] )[51,52] ;[52,53] return[55,61] name[62,67] ;[67,68] }[69,70] name[71,78] .[78,79] name[79,82] ([82,83] name[83,89] ([89,90] num[90,91] )[91,92] ,[92,93] name[94,100] ([100,101] +/-[101,102] num[102,103] )[103,104] )[104,105] ;[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: FunctionDeclaration[0,70]
    id: Identifier[9,15] name="square"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,70]
      body[0]: ExpressionStatement[26,53]
        expression: AssignmentExpression[26,52] operator="="
          left: Identifier[26,31] name="value"
          right: CallExpression[34,52]
            callee: MemberExpression[34,42]
              object: Identifier[34,38] name="Math"
              property: Identifier[39,42] name="pow"
            arguments[0]: Identifier[43,48] name="value"
            arguments[1]: Literal[50,51] value=2 raw="2"
      body[1]: ReturnStatement[55,68]
        argument: Identifier[62,67] name="value"
  body[1]: ExpressionStatement[71,106]
    expression: CallExpression[71,105]
      callee: MemberExpression[71,82]
        object: Identifier[71,78] name="console"
        property: Identifier[79,82] name="log"
      arguments[0]: CallExpression[83,92]
        callee: Identifier[83,89] name="square"
        arguments: Literal[90,91] value=3 raw="3"
      arguments[1]: CallExpression[94,104]
        callee: Identifier[94,100] name="square"
        arguments: UnaryExpression[101,103] prefix operator="-"
          argument: Literal[102,103] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function square(value) {
  value = Math.pow(value, 2);
  return value;
}
console.log(square(3), square(-2));
```

## prints {"mode":"minify"}: code

```
function square(value){value=Math.pow(value,2);return value}console.log(square(3),square(-2));
```

## prints {"mode":"minify","compress":{},"ecma":2015,"mangle":false}: code

```
function square(value){return Math.pow(value,2)}console.log(square(3),square(-2));
```

## prints {"mode":"minify","compress":{},"ecma":2016,"mangle":false}: code

```
function square(value){return value**2}console.log(square(3),square(-2));
```

## prints {"mode":"copy"}: code

```
function square(value) {
	value = Math.pow(value, 2);
	return value;
}
console.log(square(3), square(-2));

```
