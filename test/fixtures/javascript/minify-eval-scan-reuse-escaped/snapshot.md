## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] )[16,17] {[18,19] name[21,28] .[28,29] name[29,32] ([32,33] name[33,42]="eval" ([42,43] string[43,50|44,49]="value" )[50,51] )[51,52] ;[52,53] return[55,61] name[62,71] .[71,72] name[72,78] ;[78,79] }[80,81] )[81,82] ([82,83] num[83,84] ,[84,85] num[86,87] )[87,88] ;[88,89] ([90,91] function[91,99] ([100,101] name[101,106] )[106,107] {[108,109] name[111,118] .[118,119] name[119,122] ([122,123] name[123,129] ([129,130] string[130,137|131,136]="value" )[137,138] )[138,139] ;[139,140] return[142,148] name[149,158] .[158,159] name[159,165] ;[165,166] }[167,168] )[168,169] ([169,170] num[170,171] ,[171,172] num[173,174] )[174,175] ;[175,176] name[177,184] .[184,185] name[185,188] ([188,189] string[189,200|190,199]="eval" )[200,201] ;[201,202] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: ExpressionStatement[0,89]
    expression: CallExpression[0,88]
      callee: FunctionExpression[1,81]
        params: Identifier[11,16] name="value"
        body: BlockStatement[18,81]
          body[0]: ExpressionStatement[21,53]
            expression: CallExpression[21,52]
              callee: MemberExpression[21,32]
                object: Identifier[21,28] name="console"
                property: Identifier[29,32] name="log"
              arguments: CallExpression[33,51]
                callee: Identifier[33,42] name="eval"
                arguments: Literal[43,50] value="value" raw="\"value\""
          body[1]: ReturnStatement[55,79]
            argument: MemberExpression[62,78]
              object: Identifier[62,71] name="arguments"
              property: Identifier[72,78] name="length"
      arguments[0]: Literal[83,84] value=1 raw="1"
      arguments[1]: Literal[86,87] value=2 raw="2"
  body[1]: ExpressionStatement[90,176]
    expression: CallExpression[90,175]
      callee: FunctionExpression[91,168]
        params: Identifier[101,106] name="value"
        body: BlockStatement[108,168]
          body[0]: ExpressionStatement[111,140]
            expression: CallExpression[111,139]
              callee: MemberExpression[111,122]
                object: Identifier[111,118] name="console"
                property: Identifier[119,122] name="log"
              arguments: CallExpression[123,138]
                callee: Identifier[123,129] name="String"
                arguments: Literal[130,137] value="value" raw="\"value\""
          body[1]: ReturnStatement[142,166]
            argument: MemberExpression[149,165]
              object: Identifier[149,158] name="arguments"
              property: Identifier[159,165] name="length"
      arguments[0]: Literal[170,171] value=1 raw="1"
      arguments[1]: Literal[173,174] value=2 raw="2"
  body[2]: ExpressionStatement[177,202]
    expression: CallExpression[177,201]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments: Literal[189,200] value="eval" raw="\"\\u0065val\""
```

## prints {"mode":"beautify"}: code

```
(
  function (value) {
    console.log(eval("value"));
    return arguments.length;
  }
)(1, 2);
(
  function (value) {
    console.log(String("value"));
    return arguments.length;
  }
)(1, 2);
console.log("eval");
```

## prints {"mode":"minify"}: code

```
(function(value){console.log(eval("value"));return arguments.length})(1,2);(function(value){console.log(String("value"));return arguments.length})(1,2);console.log("eval");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(value){return console.log(eval("value")),arguments.length}(1,2),function(value){return console.log(String("value")),arguments.length}(1,2),console.log("eval");
```

## prints {"mode":"copy"}: code

```
(function (value) {
	console.log(\u0065val("value"));
	return arguments.length;
})(1, 2);
(function (value) {
	console.log(String("value"));
	return arguments.length;
})(1, 2);
console.log("\u0065val");

```
