## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,27] semicolon[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="width" name[4,9] value[11,27]
      value: Ident[11,27] value="-moz-fit-content"
    declarations[1]: Declaration[29,47] name="width" name[29,34] value[36,47]
      value: Ident[36,47] value="fit-content"
```

## prints {"mode":"beautify"}: code

```
p {
  width: -moz-fit-content;
  width: fit-content;
}

```

## prints {"mode":"minify"}: code

```
p{width:-moz-fit-content;width:fit-content}
```

## prints {"mode":"copy"}: code

```
p { width: -moz-fit-content; width: fit-content; }
```
