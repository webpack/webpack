## tokenizes: tokens

```
delim[0,1] ident[1,9] whitespace[9,10] delim[10,11] delim[11,12] whitespace[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,9] value="selected"
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: Delim[10,11] value="|"
    prelude[4]: Delim[11,12] value="|"
    prelude[5]: Whitespace[12,13] value=" "
    prelude[6]: Ident[13,15] value="td"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
.selected || td {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.selected || td{color:red}
```

## prints {"mode":"copy"}: code

```
.selected || td{color:red}
```
