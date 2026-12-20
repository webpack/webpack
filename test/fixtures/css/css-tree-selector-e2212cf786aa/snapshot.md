## tokenizes: tokens

```
ident[0,1] comment[1,9|3,7|1,3]/* whitespace[9,10] comment[10,18|12,16|10,12]/* ident[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[9,10] value=" "
    prelude[2]: Ident[18,19] value="b"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
a/*test*/ /*test*/b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a b{color:red}
```

## prints {"mode":"copy"}: code

```
a/*test*/ /*test*/b{color:red}
```
