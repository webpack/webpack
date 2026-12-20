## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] whitespace[35,36] ident[36,59] colon[59,60] whitespace[60,61] dimension[61,64|61,62|62,64]integer semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="scroll-margin-block-start" name[4,29] value[31,34]
      value: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
    declarations[1]: Declaration[36,64] name="scroll-margin-block-end" name[36,59] value[61,64]
      value: Dimension[61,64] name="px" value=2 integer name[62,64] value[61,62]
```

## prints {"mode":"beautify"}: code

```
a {
  scroll-margin-block-start: 1px;
  scroll-margin-block-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{scroll-margin-block:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { scroll-margin-block-start: 1px; scroll-margin-block-end: 2px; }
```
