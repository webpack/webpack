## blanks: errors

```
error[15,23]:non-abstract-class-has-abstract-method
```

## writes TypeScript's nodes: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,11] name="Shape"
    body: ClassBody[12,41]
      body: TSAbstractMethodDefinition[15,39] kind="method"
        key: Identifier[24,28] name="area"
        value: TSEmptyBodyFunctionExpression[28,39]
          returnType: TSTypeAnnotation[30,38]
            typeAnnotation: TSNumberKeyword[32,38]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Shape {
  abstract area(): number;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Shape{abstract area():number}
```
