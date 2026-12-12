## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,14]=10 end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="x"
      init: Literal[8,14] value=10 raw="0b1010"
```

## prints {"mode":"beautify"}: code

```
var x = 10;
```

## prints {"mode":"minify"}: code

```
var x=10;
```

## prints {"mode":"copy"}: code

```
var x = 0b1010
```
