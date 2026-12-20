## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] true[8,12] ;[12,13] var[14,17] name[18,19] =[20,21] false[22,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,5] name="a"
      init: Literal[8,12] value=true raw="true"
  body[1]: VariableDeclaration[14,28] kind="var"
    declarations: VariableDeclarator[18,27]
      id: Identifier[18,19] name="b"
      init: Literal[22,27] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
var a = true;
var b = false;
```

## prints {"mode":"minify"}: code

```
var a=true;var b=false;
```

## prints {"mode":"copy"}: code

```
var a = true;
var b = false;

```
