## blanks: code

```
export default     (a   )    => a;

```

## writes TypeScript's nodes: tree

```
Program[0,35] sourceType="module"
  body: ExportDefaultDeclaration[0,34] exportKind="value"
    declaration: ArrowFunctionExpression[15,33] expression
      typeParameters: TSTypeParameterDeclaration[15,19]
        params: TSTypeParameter[16,17]
          name: Identifier[16,17] name="T"
      params: Identifier[20,24] name="a"
        typeAnnotation: TSTypeAnnotation[21,24]
          typeAnnotation: TSTypeReference[23,24]
            typeName: Identifier[23,24] name="T"
      returnType: TSTypeAnnotation[25,28]
        typeAnnotation: TSTypeReference[27,28]
          typeName: Identifier[27,28] name="T"
      body: Identifier[32,33] name="a"
```

## tokenizes: tokens

```
export[0,6] default[7,14] ([19,20] name[20,21] )[24,25] =>[29,31] name[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExportDefaultDeclaration[0,34]
    declaration: ArrowFunctionExpression[19,33] expression
      params: Identifier[20,21] name="a"
      body: Identifier[32,33] name="a"
```

## prints {"mode":"beautify"}: code

```
export default (a) => a;
```

## prints {"mode":"minify"}: code

```
export default a=>a;
```

## prints {"mode":"copy"}: code

```
export default     (a   )    => a;

```

## prints {"typescript":true,"mode":"beautify"}: code

```
export default <T>(a: T): T => a;
```

## prints {"typescript":true,"mode":"minify"}: code

```
export default<T>(a:T):T=>a;
```
