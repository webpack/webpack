## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] extends[20,27] ([28,29] num[29,30] ||[31,33] class[34,39] {[40,41] }[41,42] )[42,43] {[43,44] }[44,45] name[46,47] ([47,48] )[48,49] }[49,50] )[50,51] ([51,52] )[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ExpressionStatement[0,53]
    expression: CallExpression[0,53]
      callee: FunctionExpression[1,50]
        body: BlockStatement[11,50]
          body[0]: ClassDeclaration[12,45]
            id: Identifier[18,19] name="C"
            superClass: LogicalExpression[29,42] operator="||"
              left: Literal[29,30] value=1 raw="1"
              right: ClassExpression[34,42]
                body: ClassBody[40,42]
            body: ClassBody[43,45]
          body[1]: ExpressionStatement[46,49]
            expression: CallExpression[46,49]
              callee: Identifier[46,47] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class C extends(1 || class {}){}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class C extends(1||class{}){}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class C extends(1){}g()}
```

## prints {"mode":"copy"}: code

```
(function(){class C extends (1 || class {}){} g()})()
```
