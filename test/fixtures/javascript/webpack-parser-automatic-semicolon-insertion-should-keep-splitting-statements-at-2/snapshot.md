## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,11] var[12,15] name[16,17] =[18,19] num[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="x"
      init: Literal[8,11] value=1.5 raw="1.5"
  body[1]: VariableDeclaration[12,21] kind="var"
    declarations: VariableDeclarator[16,21]
      id: Identifier[16,17] name="y"
      init: Literal[20,21] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var x = 1.5;
var y = 0;
```

## prints {"mode":"minify"}: code

```
var x=1.5;var y=0;
```

## parses {"entry":"parse","options":{"ranges":false}}: estree

```
Program[0,21](body=[VariableDeclaration[0,11](declarations=[VariableDeclarator[4,11](id=Identifier[4,5](name="x") init=Literal[8,11](value=1.5 raw="1.5"))] kind="var"),VariableDeclaration[12,21](declarations=[VariableDeclarator[16,21](id=Identifier[16,17](name="y") init=Literal[20,21](value=0 raw="0"))] kind="var")] sourceType="script")
```

## prints {"mode":"copy"}: code

```
var x = 1.5
var y = 0
```
