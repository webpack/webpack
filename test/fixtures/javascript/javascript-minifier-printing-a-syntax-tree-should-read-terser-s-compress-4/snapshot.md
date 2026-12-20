## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] name[22,29] .[29,30] name[30,34] ([34,35] name[35,36] )[36,37] ;[37,38] name[38,39] ([39,40] )[40,41] }[41,42] )[42,43] ([43,44] )[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[0,45]
      callee: FunctionExpression[1,42]
        body: BlockStatement[11,42]
          body[0]: VariableDeclaration[12,22] kind="var"
            declarations: VariableDeclarator[16,21]
              id: Identifier[16,17] name="a"
              init: CallExpression[18,21]
                callee: Identifier[18,19] name="f"
          body[1]: ExpressionStatement[22,38]
            expression: CallExpression[22,37]
              callee: MemberExpression[22,34]
                object: Identifier[22,29] name="console"
                property: Identifier[30,34] name="info"
              arguments: Identifier[35,36] name="a"
          body[2]: ExpressionStatement[38,41]
            expression: CallExpression[38,41]
              callee: Identifier[38,39] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a = f();
    console.info(a);
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a=f();console.info(a);g()})();
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
f(),g();
```

## prints {"mode":"copy"}: code

```
(function(){var a=f();console.info(a);g()})()
```
