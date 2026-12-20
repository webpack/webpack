## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] }[12,13] class[14,19] name[20,28] {[29,30] }[30,31] ([32,33] class[33,38] name[39,49] {[50,51] }[51,52] )[52,53] ;[53,54] ([55,56] class[56,61] name[62,71] {[72,73] }[73,74] )[74,75] ;[75,76] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: ClassDeclaration[0,13]
    id: Identifier[6,10] name="Eval"
    body: ClassBody[11,13]
  body[1]: ClassDeclaration[14,31]
    id: Identifier[20,28] name="evaluate"
    body: ClassBody[29,31]
  body[2]: ExpressionStatement[32,54]
    expression: ClassExpression[33,52]
      id: Identifier[39,49] name="_arguments"
      body: ClassBody[50,52]
  body[3]: ExpressionStatement[55,76]
    expression: ClassExpression[56,74]
      id: Identifier[62,71] name="argumentz"
      body: ClassBody[72,74]
```

## prints {"mode":"beautify"}: code

```
class Eval {}
class evaluate {}
(class _arguments {});
(class argumentz {});
```

## prints {"mode":"minify"}: code

```
class Eval{}class evaluate{}(class _arguments{});(class argumentz{});
```

## prints {"mode":"copy"}: code

```
class Eval {}
class evaluate {}
(class _arguments {});
(class argumentz {});

```
