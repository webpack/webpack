## tokenizes: tokens

```
delim[0,1] whitespace[1,2] delim[2,3] ident[3,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Delim[0,1] value="!"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Ident[3,7] value="body"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
! .body {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
! .body{color:red}
```

## prints {"mode":"copy"}: code

```
! .body{color:red}
```
