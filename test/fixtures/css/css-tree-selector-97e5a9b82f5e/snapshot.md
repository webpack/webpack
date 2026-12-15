## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] ident[3,7] whitespace[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="/"
    prelude[3]: Ident[3,7] value="deep"
    prelude[4]: Whitespace[7,8] value=" "
    prelude[5]: Ident[8,9] value="b"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
a /deep b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a /deep b{color:red}
```

## prints {"mode":"copy"}: code

```
a /deep b{color:red}
```
