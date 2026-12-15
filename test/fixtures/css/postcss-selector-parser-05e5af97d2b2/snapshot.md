## tokenizes: tokens

```
ident[0,6] delim[6,7] ident[7,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Ident[0,6] value="button"
    prelude[1]: Delim[6,7] value="."
    prelude[2]: Ident[7,18] value="btn-primary"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
button.btn-primary {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
button.btn-primary{color:red}
```

## prints {"mode":"copy"}: code

```
button.btn-primary{color:red}
```
