## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,12] )[12,13] {[14,15] var[17,20] name[21,22] =[23,24] name[25,26] ;[26,27] return[29,35] name[36,37] ;[37,38] }[39,40] )[40,41] ([41,42] num[42,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: FunctionExpression[1,40]
        params: Identifier[11,12] name="a"
        body: BlockStatement[14,40]
          body[0]: VariableDeclaration[17,27] kind="var"
            declarations: VariableDeclarator[21,26]
              id: Identifier[21,22] name="b"
              init: Identifier[25,26] name="a"
          body[1]: ReturnStatement[29,38]
            argument: Identifier[36,37] name="b"
      arguments: Literal[42,43] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function (a) {
    var b = a;
    return b;
  }
)(1);
```

## prints {"mode":"minify"}: code

```
(function(a){var b=a;return b})(1);
```

## prints {"mode":"copy"}: code

```
(function (a) {
	var b = a;
	return b;
})(1);

```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"b","do":"setName","args":["z"]}]}}: code

```
(function(a){var z=a;return z})(1);
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"b","do":"setName","args":["z"]}]}}: visits

```
Identifier[11,12]
Identifier[21,22] !setName
Identifier[25,26]
Identifier[36,37] !setName
```
