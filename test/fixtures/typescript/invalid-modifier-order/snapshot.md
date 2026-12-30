## blanks: errors

```
error[22,29]:invalid-modifiers-order
```

## writes TypeScript's nodes: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,42]
    id: Identifier[6,11] name="Shape"
    body: ClassBody[12,42]
      body: PropertyDefinition[15,40] static accessibility="private"
        key: Identifier[30,35] name="count"
        value: Literal[38,39] value=0 raw="0"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Shape {
  private static count = 0;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Shape{private static count=0}
```
