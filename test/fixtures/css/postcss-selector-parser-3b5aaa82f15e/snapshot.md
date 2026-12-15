## tokenizes: tokens

```
delim[0,1] ident[1,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,20] value="not-pseudo::focus"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
.not-pseudo\:\:focus {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.not-pseudo\:\:focus{color:red}
```

## prints {"mode":"copy"}: code

```
.not-pseudo\:\:focus{color:red}
```
