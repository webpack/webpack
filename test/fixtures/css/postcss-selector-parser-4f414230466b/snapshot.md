## tokenizes: tokens

```
ident[0,2] whitespace[2,3] ident[3,5] whitespace[5,6] ident[6,8] whitespace[8,9] ident[9,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Ident[3,5] value="h2"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,8] value="h3"
    prelude[5]: Whitespace[8,9] value=" "
    prelude[6]: Ident[9,11] value="h4"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 h2 h3 h4 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1 h2 h3 h4{color:red}
```

## prints {"mode":"copy"}: code

```
h1 h2 h3 h4{color:red}
```
