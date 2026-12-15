## tokenizes: tokens

```
delim[0,1] delim[1,2] ident[2,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[1,2] value="|"
    prelude[2]: Ident[2,8] value="button"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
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
