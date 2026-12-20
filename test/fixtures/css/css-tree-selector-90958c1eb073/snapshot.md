## tokenizes: tokens

```
ident[0,1] whitespace[1,3] delim[3,4] ident[4,8] delim[8,9] whitespace[9,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,3] value="  "
    prelude[2]: Delim[3,4] value="/"
    prelude[3]: Ident[4,8] value="deep"
    prelude[4]: Delim[8,9] value="/"
    prelude[5]: Whitespace[9,11] value="  "
    prelude[6]: Ident[11,12] value="b"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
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
a  /deep/  b{color:red}
```
