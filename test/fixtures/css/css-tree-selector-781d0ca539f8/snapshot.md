## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[1,2] value="/"
    prelude[2]: Ident[2,6] value="deep"
    prelude[3]: Delim[6,7] value="/"
    prelude[4]: Ident[7,8] value="b"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
a/deep/b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a/deep/b{color:red}
```

## prints {"mode":"copy"}: code

```
a/deep/b{color:red}
```
