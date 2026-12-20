## tokenizes: tokens

```
whitespace[0,3] delim[3,4] delim[4,5] ident[5,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[3,22] block[11,22]
    prelude[0]: Delim[3,4] value="*"
    prelude[1]: Delim[4,5] value="|"
    prelude[2]: Ident[5,11] value="button"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
*|button {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
*|button{color:red}
```

## prints {"mode":"copy"}: code

```
   *|button{color:red}
```
