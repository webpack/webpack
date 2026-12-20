## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] comment[8,15|10,13|8,10]/* num[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="x"
      init: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var x = 1;
```

## prints {"mode":"minify"}: code

```
var x=1;
```

## prints {"mode":"copy"}: code

```
var x = /* c */1
```
