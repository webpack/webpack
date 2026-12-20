## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] extends[20,27] ([28,29] null[29,33] ||[34,36] num[37,38] )[38,39] {[39,40] }[40,41] name[42,43] ([43,44] )[44,45] }[45,46] )[46,47] ([47,48] )[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: CallExpression[0,49]
      callee: FunctionExpression[1,46]
        body: BlockStatement[11,46]
          body[0]: ClassDeclaration[12,41]
            id: Identifier[18,19] name="C"
            superClass: LogicalExpression[29,38] operator="||"
              left: Literal[29,33] raw="null"
              right: Literal[37,38] value=1 raw="1"
            body: ClassBody[39,41]
          body[1]: ExpressionStatement[42,45]
            expression: CallExpression[42,45]
              callee: Identifier[42,43] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class C extends(null || 1){}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class C extends(null||1){}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class C extends(1){}g()}
```

## prints {"mode":"copy"}: code

```
(function(){class C extends (null || 1){} g()})()
```
