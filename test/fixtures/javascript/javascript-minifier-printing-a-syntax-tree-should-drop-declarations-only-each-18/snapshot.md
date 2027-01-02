## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] extends[20,27] ([28,29] name[29,30] ([30,31] )[31,32] ,[32,33] name[34,35] )[35,36] {[36,37] }[37,38] name[39,40] ([40,41] )[41,42] }[42,43] )[43,44] ([44,45] )[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: CallExpression[0,46]
      callee: FunctionExpression[1,43]
        body: BlockStatement[11,43]
          body[0]: ClassDeclaration[12,38]
            id: Identifier[18,19] name="C"
            superClass: SequenceExpression[29,35]
              expressions[0]: CallExpression[29,32]
                callee: Identifier[29,30] name="f"
              expressions[1]: Identifier[34,35] name="K"
            body: ClassBody[36,38]
          body[1]: ExpressionStatement[39,42]
            expression: CallExpression[39,42]
              callee: Identifier[39,40] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class C extends(f(), K){}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class C extends(f(),K){}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class C extends(f(),K){}g()}
```

## prints {"mode":"copy"}: code

```
(function(){class C extends (f(), K){} g()})()
```
