## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] .[16,17] name[17,22] ([22,23] string[23,26|24,25]="x" )[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,7] name="y"
      init: ImportExpression[10,27] phase="defer"
        source: Literal[23,26] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
const y = import.defer("x");
```

## prints {"mode":"minify"}: code

```
const y=import.defer("x");
```

## parses {"entry":"parse","options":{"sourceType":"module","importPhases":true}}: estree

```
Program[0,28](body=[VariableDeclaration[0,28](declarations=[VariableDeclarator[6,27](id=Identifier[6,7](name="y") init=ImportExpression[10,27](source=Literal[23,26](value="x" raw="\"x\"") options=null phase="defer"))] kind="const")] sourceType="module")
```
