## tokenizes: tokens

```
delim[0,1] delim[1,2] whitespace[2,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Delim[0,1] value="|"
    prelude[1]: Delim[1,2] value="*"
    prelude[2]: Whitespace[2,7] value="     "
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
|* {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
|*{color:red}
```

## prints {"mode":"copy"}: code

```
|*     {color:red}
```
