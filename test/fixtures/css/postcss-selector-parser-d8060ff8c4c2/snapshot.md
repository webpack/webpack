## tokenizes: tokens

```
ident[0,2] comma[2,3] whitespace[3,4] comment[4,12|6,10|4,6]/* whitespace[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Ident[0,2] value="h2"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Whitespace[12,13] value=" "
    prelude[4]: Ident[13,15] value="h4"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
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
h2, /*test*/ h4{color:red}
```
