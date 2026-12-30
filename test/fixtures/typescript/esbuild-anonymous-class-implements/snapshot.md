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

## writes TypeScript's nodes: tree

```
Program[0,72] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,41] exportKind="value"
    declaration: ClassDeclaration[15,41]
      implements: TSClassImplements[32,38]
        expression: Identifier[32,35] name="Foo"
        typeArguments: TSTypeParameterInstantiation[35,38]
          params: TSTypeReference[36,37]
            typeName: Identifier[36,37] name="T"
      body: ClassBody[39,41]
  body[1]: ExpressionStatement[42,71]
    expression: ClassExpression[43,69]
      implements: TSClassImplements[60,66]
        expression: Identifier[60,63] name="Foo"
        typeArguments: TSTypeParameterInstantiation[63,66]
          params: TSTypeReference[64,65]
            typeName: Identifier[64,65] name="T"
      body: ClassBody[67,69]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
export default class implements Foo<T> {}
(class implements Foo<T> {});
```

## prints {"typescript":true,"mode":"minify"}: code

```
export default class implements Foo<T>{}(class implements Foo<T>{});
```
