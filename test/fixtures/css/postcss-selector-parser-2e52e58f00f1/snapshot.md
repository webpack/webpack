## tokenizes: tokens

```
ident[0,2] whitespace[2,3] ident[3,5] comma[5,6] whitespace[6,7] ident[7,9] whitespace[9,10] ident[10,12] comma[12,13] whitespace[13,14] ident[14,16] whitespace[16,17] ident[17,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Ident[3,5] value="h2"
    prelude[3]: Comma[5,6] value=","
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Ident[7,9] value="h2"
    prelude[6]: Whitespace[9,10] value=" "
    prelude[7]: Ident[10,12] value="h3"
    prelude[8]: Comma[12,13] value=","
    prelude[9]: Whitespace[13,14] value=" "
    prelude[10]: Ident[14,16] value="h3"
    prelude[11]: Whitespace[16,17] value=" "
    prelude[12]: Ident[17,19] value="h4"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 h2,
h2 h3,
h3 h4 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1 h2,h2 h3,h3 h4{color:red}
```

## prints {"mode":"copy"}: code

```
h1 h2, h2 h3, h3 h4{color:red}
```
