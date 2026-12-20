## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] class[8,13] extends[14,21] name[22,23] {[24,25] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: VariableDeclaration[0,26] kind="var"
    declarations: VariableDeclarator[4,26]
      id: Identifier[4,5] name="A"
      init: ClassExpression[8,26]
        superClass: Identifier[22,23] name="B"
        body: ClassBody[24,26]
```

## prints {"mode":"beautify"}: code

```
var A = class extends B {};
```

## prints {"mode":"minify"}: code

```
var A=class extends B{};
```

## prints {"mode":"copy"}: code

```
var A = class extends B {}
```
