## blanks: errors

```
error[0,1]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: BinaryExpression[0,14] operator="*"
      left: TSAsExpression[0,10]
        expression: BinaryExpression[0,5] operator="+"
          left: Identifier[0,1] name="a"
          right: Identifier[4,5] name="b"
        typeAnnotation: TSTypeReference[9,10]
          typeName: Identifier[9,10] name="C"
      right: Identifier[13,14] name="d"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
((a + b) as C) * d;
```

## prints {"typescript":true,"mode":"minify"}: code

```
((a+b)as C)*d;
```
