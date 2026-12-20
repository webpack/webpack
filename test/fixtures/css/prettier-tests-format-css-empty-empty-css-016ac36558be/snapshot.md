## tokenizes: tokens

```
whitespace[0,1] ident[1,8] left-square-bracket[8,9] ident[9,13] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,20] ident[20,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,28] ident[28,38] colon[38,39] whitespace[39,40] ident[40,50] semicolon[50,51] semicolon[51,52] whitespace[52,55] ident[55,60] colon[60,61] whitespace[61,62] ident[62,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] whitespace[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: QualifiedRule[1,18] block[15,18]
    prelude[0]: Ident[1,8] value="details"
    prelude[1]: SimpleBlock[8,14] value="["
      value: Ident[9,13] value="open"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[20,68] block[24,68]
    prelude[0]: Ident[20,23] value="div"
    prelude[1]: Whitespace[23,24] value=" "
    declarations[0]: Declaration[28,50] name="box-sizing" name[28,38] value[40,50]
      value: Ident[40,50] value="border-box"
    declarations[1]: Declaration[55,65] name="color" name[55,60] value[62,65]
      value: Ident[62,65] value="red"
```

## prints {"mode":"beautify"}: code

```
details[open] {
}

div {
  box-sizing: border-box;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div{box-sizing:border-box;color:red}
```

## prints {"mode":"copy"}: code

```

details[open] {
}

div {
  box-sizing: border-box;;
  color: red;
}

```
