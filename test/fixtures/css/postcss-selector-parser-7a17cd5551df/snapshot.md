## tokenizes: tokens

```
delim[0,1] delim[1,2] ident[2,8] whitespace[8,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[1,2] value="|"
    prelude[2]: Ident[2,8] value="button"
    prelude[3]: Whitespace[8,13] value="     "
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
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
*|button     {color:red}
```
