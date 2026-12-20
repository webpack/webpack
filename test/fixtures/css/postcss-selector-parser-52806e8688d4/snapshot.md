## tokenizes: tokens

```
ident[0,2] whitespace[2,3] delim[3,4] whitespace[4,5] ident[5,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Delim[3,4] value="~"
    prelude[3]: Whitespace[4,5] value=" "
    prelude[4]: Ident[5,7] value="h2"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 ~ h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1~h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1 ~ h2{color:red}
```
