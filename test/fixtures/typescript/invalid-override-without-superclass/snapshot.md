## blanks: errors

```
error[15,23]:override-not-in-sub-class
```

## writes TypeScript's nodes: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,11] name="Shape"
    body: ClassBody[12,41]
      body: PropertyDefinition[15,39] override
        key: Identifier[24,28] name="name"
        value: Literal[31,38] value="shape" raw="\"shape\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Shape {
  override name = "shape";
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Shape{override name="shape"}
```
