## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,30] semicolon[30,31] whitespace[31,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,55] semicolon[55,56] whitespace[56,57] ident[57,62] colon[62,63] whitespace[63,64] ident[64,75] semicolon[75,76] whitespace[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[2,78]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,30] name="width" name[4,9] value[11,30]
      value: Ident[11,30] value="-webkit-fit-content"
    declarations[1]: Declaration[32,55] name="width" name[32,37] value[39,55]
      value: Ident[39,55] value="-moz-fit-content"
    declarations[2]: Declaration[57,75] name="width" name[57,62] value[64,75]
      value: Ident[64,75] value="fit-content"
```

## prints {"mode":"beautify"}: code

```
p {
  width: -webkit-fit-content;
  width: -moz-fit-content;
  width: fit-content;
}

```

## prints {"mode":"minify"}: code

```
p{width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}
```

## prints {"mode":"copy"}: code

```
p { width: -webkit-fit-content; width: -moz-fit-content; width: fit-content; }
```
