## tokenizes: tokens

```
delim[0,1] ident[1,9] delim[9,10] delim[10,11] ident[11,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,9] value="selected"
    prelude[2]: Delim[9,10] value="|"
    prelude[3]: Delim[10,11] value="|"
    prelude[4]: Ident[11,13] value="td"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
.selected||td {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.selected||td{color:red}
```

## prints {"mode":"copy"}: code

```
.selected||td{color:red}
```
