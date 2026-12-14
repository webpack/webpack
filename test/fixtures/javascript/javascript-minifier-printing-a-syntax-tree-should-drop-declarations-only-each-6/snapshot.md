## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] }[20,21] class[22,27] name[28,29] extends[30,37] ([38,39] null[39,43] &&[44,46] name[47,48] )[48,49] {[49,50] }[50,51] name[52,53] ([53,54] )[54,55] }[55,56] )[56,57] ([57,58] )[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ExpressionStatement[0,59]
    expression: CallExpression[0,59]
      callee: FunctionExpression[1,56]
        body: BlockStatement[11,56]
          body[0]: ClassDeclaration[12,21]
            id: Identifier[18,19] name="K"
            body: ClassBody[19,21]
          body[1]: ClassDeclaration[22,51]
            id: Identifier[28,29] name="C"
            superClass: LogicalExpression[39,48] operator="&&"
              left: Literal[39,43] raw="null"
              right: Identifier[47,48] name="K"
            body: ClassBody[49,51]
          body[2]: ExpressionStatement[52,55]
            expression: CallExpression[52,55]
              callee: Identifier[52,53] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    class K {}
    class C extends(null && K){}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class K{}class C extends(null&&K){}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class C extends(null){}g()}
```

## prints {"mode":"copy"}: code

```
(function(){class K{} class C extends (null && K){} g()})()
```
