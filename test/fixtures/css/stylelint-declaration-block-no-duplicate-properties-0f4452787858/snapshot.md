## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,22] semicolon[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="width" name[4,9] value[11,22]
      value: Ident[11,22] value="fit-content"
    declarations[1]: Declaration[24,47] name="width" name[24,29] value[31,47]
      value: Ident[31,47] value="-moz-fit-content"
```

## prints {"mode":"beautify"}: code

```
p {
  width: fit-content;
  width: -moz-fit-content;
}

```

## prints {"mode":"minify"}: code

```
p{width:fit-content;width:-moz-fit-content}
```

## prints {"mode":"copy"}: code

```
p { width: fit-content; width: -moz-fit-content; }
```
