## tokenizes: tokens

```
comment[0,3|2,3|0,2]#! name[4,7] name[8,9] =[10,11] num[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[4,14] kind="let"
    declarations: VariableDeclarator[8,13]
      id: Identifier[8,9] name="y"
      init: Literal[12,13] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
#!x
let y = 1;
```

## prints {"mode":"minify"}: code

```
#!x
let y=1;
```
