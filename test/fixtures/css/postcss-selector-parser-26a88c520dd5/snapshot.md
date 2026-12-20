## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] ident[6,9] delim[9,10] string[10,17|11,16] right-square-bracket[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Ident[0,5] value="label"
    prelude[1]: SimpleBlock[5,18] value="["
      value[0]: Ident[6,9] value="for"
      value[1]: Delim[9,10] value="="
      value[2]: String[10,17] value="email" value[11,16]
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
label[for="email"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
label[for=email]{color:red}
```

## prints {"mode":"copy"}: code

```
label[for="email"]{color:red}
```
