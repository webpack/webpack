## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer semicolon[31,32] whitespace[32,33] ident[33,54] colon[54,55] whitespace[55,56] dimension[56,60|56,58|58,60]integer semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,31] name="-webkit-border-radius" name[4,25] value[27,31]
      value: Dimension[27,31] name="px" value=12 integer name[29,31] value[27,29]
    declarations[1]: Declaration[33,60] name="-webkit-border-radius" name[33,54] value[56,60]
      value: Dimension[56,60] name="px" value=10 integer name[58,60] value[56,58]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-border-radius: 12px;
  -webkit-border-radius: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-border-radius:10px}
```

## prints {"mode":"copy"}: code

```
a { -webkit-border-radius: 12px; -webkit-border-radius: 10px; }
```
