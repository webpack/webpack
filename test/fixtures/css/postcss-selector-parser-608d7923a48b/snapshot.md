## tokenizes: tokens

```
ident[0,2] comma[2,3] whitespace[3,4] ident[4,6] colon[6,7] function[7,11|7,10] ident[11,13] comma[13,14] whitespace[14,15] ident[15,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Ident[4,6] value="h2"
    prelude[4]: Colon[6,7] value=":"
    prelude[5]: Function[7,18] name="not" name[7,10]
      value[0]: Ident[11,13] value="h3"
      value[1]: Comma[13,14] value=","
      value[2]: Whitespace[14,15] value=" "
      value[3]: Ident[15,17] value="h4"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
h1,
h2:not(h3, h4) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1,h2:not(h3,h4){color:red}
```

## prints {"mode":"copy"}: code

```
h1, h2:not(h3, h4){color:red}
```
