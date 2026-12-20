## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,12]=255 end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,5] name="x"
      init: Literal[8,12] value=255 raw="0xFF"
```

## prints {"mode":"beautify"}: code

```
var x = 255;
```

## prints {"mode":"minify"}: code

```
var x=255;
```

## prints {"mode":"copy"}: code

```
var x = 0xFF
```
