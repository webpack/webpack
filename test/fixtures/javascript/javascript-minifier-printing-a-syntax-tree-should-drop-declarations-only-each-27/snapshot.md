## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] }[20,21] class[22,27] name[28,29] extends[30,37] ([38,39] null[39,43] &&[44,46] name[47,48] ||[49,51] class[52,57] {[58,59] }[59,60] )[60,61] {[61,62] }[62,63] name[64,65] ([65,66] )[66,67] }[67,68] )[68,69] ([69,70] )[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: ExpressionStatement[0,71]
    expression: CallExpression[0,71]
      callee: FunctionExpression[1,68]
        body: BlockStatement[11,68]
          body[0]: ClassDeclaration[12,21]
            id: Identifier[18,19] name="K"
            body: ClassBody[19,21]
          body[1]: ClassDeclaration[22,63]
            id: Identifier[28,29] name="C"
            superClass: LogicalExpression[39,60] operator="||"
              left: LogicalExpression[39,48] operator="&&"
                left: Literal[39,43] raw="null"
                right: Identifier[47,48] name="K"
              right: ClassExpression[52,60]
                body: ClassBody[58,60]
            body: ClassBody[61,63]
          body[2]: ExpressionStatement[64,67]
            expression: CallExpression[64,67]
              callee: Identifier[64,65] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class K {}
    class C extends(null && K || class {}){}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class K{}class C extends(null&&K||class{}){}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class C extends class{}{}g()}
```

## prints {"mode":"copy"}: code

```
(function(){class K{} class C extends (null && K || class {}){} g()})()
```
