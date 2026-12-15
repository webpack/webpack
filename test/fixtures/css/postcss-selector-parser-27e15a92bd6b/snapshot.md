## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,7] delim[7,8] ident[8,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="one"
    prelude[2]: Whitespace[4,7] value="   "
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,11] value="two"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
.one .two {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.one .two{color:red}
```

## prints {"mode":"copy"}: code

```
.one   .two{color:red}
```
