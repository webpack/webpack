## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,22] semicolon[22,23] whitespace[23,24] ident[24,36] colon[36,37] whitespace[37,38] dimension[38,42|38,39|39,42]integer semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="padding-left" name[4,16] value[18,22]
      value: Ident[18,22] value="auto"
    declarations[1]: Declaration[24,42] name="padding-left" name[24,36] value[38,42]
      value: Dimension[38,42] name="rem" value=1 integer name[39,42] value[38,39]
```

## prints {"mode":"beautify"}: code

```
p {
  padding-left: auto;
  padding-left: 1rem;
}

```

## prints {"mode":"minify"}: code

```
p{padding-left:auto;padding-left:1rem}
```

## prints {"mode":"copy"}: code

```
p { padding-left: auto; padding-left: 1rem; }
```
