## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,19] =[20,21] num[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="π"
      init: Literal[8,9] value=1 raw="1"
  body[1]: VariableDeclaration[11,24] kind="var"
    declarations: VariableDeclarator[15,23]
      id: Identifier[15,19] name="café"
      init: Literal[22,23] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var π = 1;
var café = 2;
```

## prints {"mode":"minify"}: code

```
var π=1;var café=2;
```

## prints {"mode":"copy"}: code

```
var π = 1; var café = 2;
```
