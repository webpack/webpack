## blanks: errors

```
error[0,1]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: BinaryExpression[0,12] operator="**"
      left: TSAsExpression[0,7]
        expression: UnaryExpression[0,2] prefix operator="-"
          argument: Identifier[1,2] name="a"
        typeAnnotation: TSTypeReference[6,7]
          typeName: Identifier[6,7] name="B"
      right: Identifier[11,12] name="c"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
(-a as B) ** c;
```

## prints {"typescript":true,"mode":"minify"}: code

```
(-a as B)**c;
```
