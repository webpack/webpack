## tokenizes: tokens

```
name[0,4] ([4,5] this[5,9] ,[9,10] ([11,12] comment[12,44|14,42|12,14]/* function[45,53] ([54,55] )[55,56] {[57,58] var[60,63] name[64,69] ;[69,70] return[72,78] name[79,84] ;[84,85] }[86,87] )[87,88] )[88,89] ;[89,90] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body: ExpressionStatement[0,90]
    expression: CallExpression[0,89]
      callee: Identifier[0,4] name="call"
      arguments[0]: ThisExpression[5,9]
      arguments[1]: FunctionExpression[45,87]
        body: BlockStatement[57,87]
          body[0]: VariableDeclaration[60,70] kind="var"
            declarations: VariableDeclarator[64,69]
              id: Identifier[64,69] name="value"
          body[1]: ReturnStatement[72,85]
            argument: Identifier[79,84] name="value"
```

## prints {"mode":"beautify"}: code

```
call(this, function () {
  var value;
  return value;
});
```

## prints {"mode":"minify"}: code

```
call(this,function(){var value;return value});
```

## prints {"mode":"beautify","format":{"comments":"all"}}: code

```
call(
  this,
  /*! retained argument comment */function () {
    var value;
    return value;
  }
);
```

## prints {"mode":"copy"}: code

```
call(this, (/*! retained argument comment */ function () {
	var value;
	return value;
}));

```
