## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] ident[3,7] delim[7,8] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="/"
    prelude[3]: Ident[3,7] value="deep"
    prelude[4]: Delim[7,8] value="/"
    prelude[5]: Whitespace[8,9] value=" "
    prelude[6]: Ident[9,10] value="b"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
a /deep/ b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a /deep/ b{color:red}
```

## prints {"mode":"copy"}: code

```
a /deep/ b{color:red}
```
