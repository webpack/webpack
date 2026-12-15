## tokenizes: tokens

```
whitespace[0,3] delim[3,4] delim[4,5] delim[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[3,17] block[6,17]
    prelude[0]: Delim[3,4] value="*"
    prelude[1]: Delim[4,5] value="|"
    prelude[2]: Delim[5,6] value="*"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
*|* {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
*|*{color:red}
```

## prints {"mode":"copy"}: code

```
   *|*{color:red}
```
