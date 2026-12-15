## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,31] colon[31,32] whitespace[32,33] dimension[33,36|33,34|34,36]integer semicolon[36,37] whitespace[37,38] ident[38,63] colon[63,64] whitespace[64,65] dimension[65,68|65,66|66,68]integer semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[2,71]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,36] name="scroll-padding-inline-start" name[4,31] value[33,36]
      value: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
    declarations[1]: Declaration[38,68] name="scroll-padding-inline-end" name[38,63] value[65,68]
      value: Dimension[65,68] name="px" value=2 integer name[66,68] value[65,66]
```

## prints {"mode":"beautify"}: code

```
a {
  scroll-padding-inline-start: 1px;
  scroll-padding-inline-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{scroll-padding-inline:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { scroll-padding-inline-start: 1px; scroll-padding-inline-end: 2px; }
```
