## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] name[20,27] .[27,28] name[28,31] ([31,32] name[32,33] )[33,34] ;[34,35] }[36,37] )[37,38] ([38,39] num[39,40] ,[40,41] num[42,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: FunctionExpression[1,37]
        params[0]: Identifier[11,12] name="a"
        params[1]: Identifier[14,15] name="b"
        body: BlockStatement[17,37]
          body: ExpressionStatement[20,35]
            expression: CallExpression[20,34]
              callee: MemberExpression[20,31]
                object: Identifier[20,27] name="console"
                property: Identifier[28,31] name="log"
              arguments: Identifier[32,33] name="b"
      arguments[0]: Literal[39,40] value=3 raw="3"
      arguments[1]: Literal[42,43] value=9 raw="9"
```

## prints {"mode":"beautify"}: code

```
(
  function (a, b) {
    console.log(b);
  }
)(3, 9);
```

## prints {"mode":"minify"}: code

```
(function(a,b){console.log(b)})(3,9);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
console.log(9);
```

## prints {"mode":"copy"}: code

```
(function (a, b) {
	console.log(b);
})(3, 9);

```
