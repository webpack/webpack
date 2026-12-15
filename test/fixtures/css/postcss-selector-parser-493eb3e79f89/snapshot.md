## tokenizes: tokens

```
ident[0,2] colon[2,3] ident[3,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Ident[3,14] value="first-child"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:first-child {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:first-child{color:red}
```

## prints {"mode":"copy"}: code

```
h1:first-child{color:red}
```
