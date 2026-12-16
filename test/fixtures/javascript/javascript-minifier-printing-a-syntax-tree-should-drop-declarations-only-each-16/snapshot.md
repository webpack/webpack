## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] extends[20,27] name[28,29] {[29,30] }[30,31] class[32,37] name[38,39] {[39,40] }[40,41] name[42,43] ([43,44] )[44,45] }[45,46] )[46,47] ([47,48] )[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: CallExpression[0,49]
      callee: FunctionExpression[1,46]
        body: BlockStatement[11,46]
          body[0]: ClassDeclaration[12,31]
            id: Identifier[18,19] name="C"
            superClass: Identifier[28,29] name="K"
            body: ClassBody[29,31]
          body[1]: ClassDeclaration[32,41]
            id: Identifier[38,39] name="K"
            body: ClassBody[39,41]
          body[2]: ExpressionStatement[42,45]
            expression: CallExpression[42,45]
              callee: Identifier[42,43] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class C extends K {}
    class K {}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class C extends K{}class K{}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class C extends K{}class K{}g()}
```

## prints {"mode":"copy"}: code

```
(function(){class C extends K{} class K{} g()})()
```
