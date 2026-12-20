## tokenizes: tokens

```
delim[0,1] ident[1,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,18] value="not-pseudo:focus"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
.not-pseudo\:focus {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.not-pseudo\:focus{color:red}
```

## prints {"mode":"copy"}: code

```
.not-pseudo\:focus{color:red}
```
