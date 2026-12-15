## tokenizes: tokens

```
delim[0,1] whitespace[1,10] delim[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,10] value="         "
    prelude[2]: Delim[10,11] value="*"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
* * {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
* *{color:red}
```

## prints {"mode":"copy"}: code

```
*         *{color:red}
```
