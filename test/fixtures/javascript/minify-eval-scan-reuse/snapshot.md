## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] )[16,17] {[18,19] name[21,28] .[28,29] name[29,32] ([32,33] name[33,37] ([37,38] string[38,45|39,44]="value" )[45,46] )[46,47] ;[47,48] return[50,56] name[57,66] .[66,67] name[67,73] ;[73,74] }[75,76] )[76,77] ([77,78] num[78,79] ,[79,80] num[81,82] )[82,83] ;[83,84] ([85,86] function[86,94] ([95,96] name[96,101] )[101,102] {[103,104] name[106,113] .[113,114] name[114,117] ([117,118] name[118,124] ([124,125] string[125,132|126,131]="value" )[132,133] )[133,134] ;[134,135] return[137,143] name[144,153] .[153,154] name[154,160] ;[160,161] }[162,163] )[163,164] ([164,165] num[165,166] ,[166,167] num[168,169] )[169,170] ;[170,171] name[172,179] .[179,180] name[180,183] ([183,184] string[184,190|185,189]="eval" )[190,191] ;[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: ExpressionStatement[0,84]
    expression: CallExpression[0,83]
      callee: FunctionExpression[1,76]
        params: Identifier[11,16] name="value"
        body: BlockStatement[18,76]
          body[0]: ExpressionStatement[21,48]
            expression: CallExpression[21,47]
              callee: MemberExpression[21,32]
                object: Identifier[21,28] name="console"
                property: Identifier[29,32] name="log"
              arguments: CallExpression[33,46]
                callee: Identifier[33,37] name="eval"
                arguments: Literal[38,45] value="value" raw="\"value\""
          body[1]: ReturnStatement[50,74]
            argument: MemberExpression[57,73]
              object: Identifier[57,66] name="arguments"
              property: Identifier[67,73] name="length"
      arguments[0]: Literal[78,79] value=1 raw="1"
      arguments[1]: Literal[81,82] value=2 raw="2"
  body[1]: ExpressionStatement[85,171]
    expression: CallExpression[85,170]
      callee: FunctionExpression[86,163]
        params: Identifier[96,101] name="value"
        body: BlockStatement[103,163]
          body[0]: ExpressionStatement[106,135]
            expression: CallExpression[106,134]
              callee: MemberExpression[106,117]
                object: Identifier[106,113] name="console"
                property: Identifier[114,117] name="log"
              arguments: CallExpression[118,133]
                callee: Identifier[118,124] name="String"
                arguments: Literal[125,132] value="value" raw="\"value\""
          body[1]: ReturnStatement[137,161]
            argument: MemberExpression[144,160]
              object: Identifier[144,153] name="arguments"
              property: Identifier[154,160] name="length"
      arguments[0]: Literal[165,166] value=1 raw="1"
      arguments[1]: Literal[168,169] value=2 raw="2"
  body[2]: ExpressionStatement[172,192]
    expression: CallExpression[172,191]
      callee: MemberExpression[172,183]
        object: Identifier[172,179] name="console"
        property: Identifier[180,183] name="log"
      arguments: Literal[184,190] value="eval" raw="\"eval\""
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

## prints {"mode":"copy"}: code

```
(function (value) {
	console.log(eval("value"));
	return arguments.length;
})(1, 2);
(function (value) {
	console.log(String("value"));
	return arguments.length;
})(1, 2);
console.log("eval");

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(value){return console.log(eval("value")),arguments.length}(1,2),function(value){return console.log(String("value")),arguments.length}(1,2),console.log("eval");
```
