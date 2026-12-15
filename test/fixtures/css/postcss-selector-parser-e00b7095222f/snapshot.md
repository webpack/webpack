## tokenizes: tokens

```
ident[0,2] whitespace[2,11] ident[11,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,11] value="         "
    prelude[2]: Ident[11,13] value="h2"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1 h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1         h2{color:red}
```
