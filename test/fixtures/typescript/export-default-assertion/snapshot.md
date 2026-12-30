## blanks: code

```
export default a                  ;

```

## writes TypeScript's nodes: tree

```
Program[0,36] sourceType="module"
  body: ExportDefaultDeclaration[0,35] exportKind="value"
    declaration: TSSatisfiesExpression[15,34]
      expression: TSAsExpression[15,22]
        expression: TSNonNullExpression[15,17]
          expression: Identifier[15,16] name="a"
        typeAnnotation: TSTypeReference[21,22]
          typeName: Identifier[21,22] name="B"
      typeAnnotation: TSTypeReference[33,34]
        typeName: Identifier[33,34] name="C"
```

## tokenizes: tokens

```
export[0,6] default[7,14] name[15,16] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExportDefaultDeclaration[0,35]
    declaration: Identifier[15,16] name="a"
```

## prints {"mode":"beautify"}: code

```
export default a;
```

## prints {"mode":"copy"}: code

```
export default a                  ;

```

## prints {"typescript":true,"mode":"beautify"}: code

```
export default a! as B satisfies C;
```

## prints {"typescript":true,"mode":"minify"}: code

```
export default a!as B satisfies C;
```

## prints {"mode":"minify"}: code

```
export default a;
```
