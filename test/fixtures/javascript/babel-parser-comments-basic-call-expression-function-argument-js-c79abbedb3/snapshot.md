## tokenizes: tokens

```
name[0,4] ([4,5] function[5,13] ([13,14] )[14,15] {[16,17] var[20,23] name[24,25] =[26,27] num[28,29] ;[29,30] comment[33,39|35,39|33,35]// }[40,41] comment[42,48|44,48|42,44]// )[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: CallExpression[0,50]
      callee: Identifier[0,4] name="test"
      arguments: FunctionExpression[5,41]
        body: BlockStatement[16,41]
          body: VariableDeclaration[20,30] kind="var"
            declarations: VariableDeclarator[24,29]
              id: Identifier[24,25] name="a"
              init: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
test(
  function() {
    var a = 1;
  }
);
```

## prints {"mode":"minify"}: code

```
test(function(){var a=1});
```

## prints {"mode":"copy"}: code

```
test(function() {
  var a = 1;
  // one
}
// two
);

```
