## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[12,15] name[16,17] =[18,19] name[20,21] +/-[22,23] num[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: VariableDeclaration[12,26] kind="var"
    declarations: VariableDeclarator[16,25]
      id: Identifier[16,17] name="b"
      init: BinaryExpression[20,25] operator="+"
        left: Identifier[20,21] name="a"
        right: Literal[24,25] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var a = 1;

var b = a + 1;
```

## prints {"mode":"minify"}: code

```
var a=1;var b=a+1;
```

## prints {"mode":"copy"}: code

```
var a = 1;

var b = a + 1;

```
