## tokenizes: tokens

```
ident[0,2] comment[2,10|4,8|2,4]/* ident[10,12] comment[12,20|14,18|12,14]/* delim[20,21] ident[21,25] comment[25,33|27,31|25,27]/* left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[33,44]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Ident[10,12] value="h2"
    prelude[2]: Delim[20,21] value="."
    prelude[3]: Ident[21,25] value="test"
    declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
h1/*test*/h2/*test*/.test/*test*/ {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1/**/h2.test{color:red}
```

## prints {"mode":"copy"}: code

```
h1/*test*/h2/*test*/.test/*test*/{color:red}
```
