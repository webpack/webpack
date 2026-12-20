## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] comment[2,10|4,8|2,4]/* right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  /*test*/
}

```

## prints {"mode":"copy"}: code

```
a{/*test*/}
```
