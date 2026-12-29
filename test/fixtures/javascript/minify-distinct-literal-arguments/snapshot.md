## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,15] ,[15,16] name[17,22] )[22,23] {[24,25] name[27,34] .[34,35] name[35,38] ([38,39] name[39,43] ==/!=/===/!==[44,47] name[48,53] )[53,54] ;[54,55] }[56,57] )[57,58] ([58,59] {[59,60] }[60,61] ,[61,62] {[63,64] }[64,65] )[65,66] ;[66,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body: ExpressionStatement[0,67]
    expression: CallExpression[0,66]
      callee: FunctionExpression[1,57]
        params[0]: Identifier[11,15] name="left"
        params[1]: Identifier[17,22] name="right"
        body: BlockStatement[24,57]
          body: ExpressionStatement[27,55]
            expression: CallExpression[27,54]
              callee: MemberExpression[27,38]
                object: Identifier[27,34] name="console"
                property: Identifier[35,38] name="log"
              arguments: BinaryExpression[39,53] operator="==="
                left: Identifier[39,43] name="left"
                right: Identifier[48,53] name="right"
      arguments[0]: ObjectExpression[59,61]
      arguments[1]: ObjectExpression[63,65]
```

## prints {"mode":"beautify"}: code

```
(
  function (left, right) {
    console.log(left === right);
  }
)({}, {});
```

## prints {"mode":"minify"}: code

```
(function(left,right){console.log(left===right)})({},{});
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log({}==={});
```

## prints {"mode":"copy"}: code

```
(function (left, right) {
	console.log(left === right);
})({}, {});

```
