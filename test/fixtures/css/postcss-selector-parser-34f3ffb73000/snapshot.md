## tokenizes: tokens

```
ident[0,2] comma[2,3] comment[3,11|5,9|3,5]/* ident[11,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Ident[0,2] value="h2"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Ident[11,13] value="h4"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
h2, /*test*/
h4 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h2,h4{color:red}
```

## prints {"mode":"copy"}: code

```
h2,/*test*/h4{color:red}
```
