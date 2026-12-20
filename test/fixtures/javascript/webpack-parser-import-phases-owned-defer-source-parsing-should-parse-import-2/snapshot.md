## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] .[16,17] name[17,23] ([23,24] string[24,27|25,26]="x" )[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: VariableDeclaration[0,29] kind="const"
    declarations: VariableDeclarator[6,28]
      id: Identifier[6,7] name="y"
      init: ImportExpression[10,28] phase="source"
        source: Literal[24,27] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
const y = import.source("x");
```

## prints {"mode":"minify"}: code

```
const y=import.source("x");
```

## parses {"entry":"parse","options":{"sourceType":"module","importPhases":true}}: estree

```
Program[0,29](body=[VariableDeclaration[0,29](declarations=[VariableDeclarator[6,28](id=Identifier[6,7](name="y") init=ImportExpression[10,28](source=Literal[24,27](value="x" raw="\"x\"") options=null phase="source"))] kind="const")] sourceType="module")
```
