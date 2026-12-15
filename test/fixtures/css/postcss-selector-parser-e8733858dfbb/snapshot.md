## tokenizes: tokens

```
ident[0,2] comment[2,10|4,8|2,4]/* comma[10,11] whitespace[11,12] ident[12,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,2] value="h2"
    prelude[1]: Comma[10,11] value=","
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,14] value="h4"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
h2/*test*/, h4 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h2,h4{color:red}
```

## prints {"mode":"copy"}: code

```
h2/*test*/, h4{color:red}
```
