## tokenizes: tokens

```
ident[0,2] comma[2,3] whitespace[3,4] comment[4,12|6,10|4,6]/* whitespace[12,13] comment[13,21|15,19|13,15]/* whitespace[21,22] ident[22,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Ident[0,2] value="h2"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Whitespace[12,13] value=" "
    prelude[4]: Whitespace[21,22] value=" "
    prelude[5]: Ident[22,24] value="h4"
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
h2, /*test*/ /*test*/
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
h2, /*test*/ /*test*/ h4{color:red}
```
