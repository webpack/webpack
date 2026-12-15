## tokenizes: tokens

```
ident[0,1] comment[1,9|3,7|1,3]/* whitespace[9,10] delim[10,11] ident[11,15] delim[15,16] whitespace[16,17] comment[17,25|19,23|17,19]/* ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[26,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[9,10] value=" "
    prelude[2]: Delim[10,11] value="/"
    prelude[3]: Ident[11,15] value="deep"
    prelude[4]: Delim[15,16] value="/"
    prelude[5]: Whitespace[16,17] value=" "
    prelude[6]: Ident[25,26] value="b"
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
a/*test*/ /deep/ /*test*/b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a /deep/ b{color:red}
```

## prints {"mode":"copy"}: code

```
a/*test*/ /deep/ /*test*/b{color:red}
```
