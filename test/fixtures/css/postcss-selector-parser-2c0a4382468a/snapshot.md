## tokenizes: tokens

```
ident[0,2] whitespace[2,3] ident[3,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Ident[3,5] value="h2"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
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
h1 h2{color:red}
```
