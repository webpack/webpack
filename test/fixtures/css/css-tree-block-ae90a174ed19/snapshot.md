## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] comment[2,10|4,8|2,4]/* ident[10,12] colon[12,13] ident[13,15] comment[15,23|17,21|15,17]/* semicolon[23,24] comment[24,32|26,30|24,26]/* ident[32,34] colon[34,35] ident[35,37] comment[37,45|39,43|37,39]/* right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[10,23] name="p0" name[10,12] value[13,15]
      value: Ident[13,15] value="v0"
    declarations[1]: Declaration[32,45] name="p1" name[32,34] value[35,37]
      value: Ident[35,37] value="v1"
```

## prints {"mode":"beautify"}: code

```
a {
  /*test*/
  p0: v0 /*test*/; /*test*/
  p1: v1 /*test*/;
}

```

## prints {"mode":"minify"}: code

```
a{p0:v0;p1:v1}
```

## prints {"mode":"copy"}: code

```
a{/*test*/p0:v0/*test*/;/*test*/p1:v1/*test*/}
```
