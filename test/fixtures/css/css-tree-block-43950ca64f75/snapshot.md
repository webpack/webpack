## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] comment[2,10|4,8|2,4]/* ident[10,11] colon[11,12] ident[12,13] comment[13,21|15,19|13,15]/* right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[10,21] name="p" name[10,11] value[12,13]
      value: Ident[12,13] value="v"
```

## prints {"mode":"beautify"}: code

```
a {
  /*test*/
  p: v /*test*/;
}

```

## prints {"mode":"minify"}: code

```
a{p:v}
```

## prints {"mode":"copy"}: code

```
a{/*test*/p:v/*test*/}
```
