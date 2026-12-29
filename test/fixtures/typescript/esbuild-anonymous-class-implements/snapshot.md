## blanks: code

```
export default class                   {}
(class                   {});

```

## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] {[39,40] }[40,41] ([42,43] class[43,48] {[67,68] }[68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,41]
    declaration: ClassDeclaration[15,41]
      body: ClassBody[39,41]
  body[1]: ExpressionStatement[42,71]
    expression: ClassExpression[43,69]
      body: ClassBody[67,69]
```

## prints {"mode":"beautify"}: code

```
export default class {}
(class {});
```

## prints {"mode":"minify"}: code

```
export default class{}(class{});
```

## prints {"mode":"copy"}: code

```
export default class                   {}
(class                   {});

```
