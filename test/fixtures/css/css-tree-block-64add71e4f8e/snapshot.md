## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] comment[2,10|4,8|2,4]/* semicolon[10,11] comment[11,19|13,17|11,13]/* right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  /*test*/ /*test*/
}

```

## prints {"mode":"copy"}: code

```
a{/*test*/;/*test*/}
```
