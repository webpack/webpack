## tokenizes: tokens

```
const[0,5] name[11,12] comment[16,24|18,22|16,18]/* =[27,28] num[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: VariableDeclaration[0,30] kind="const"
    declarations: VariableDeclarator[11,30]
      id: Identifier[11,12] name="y"
      init: Literal[29,30] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const y = 5;
```

## prints {"mode":"minify"}: code

```
const y=5;
```

## prints {"mode":"copy"}: code

```
const      y    /* hi */   = 5

```
