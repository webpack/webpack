## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="grId-tEMplate-Rows" name[4,22] value[23,31]
      value[0]: Dimension[23,26] name="fr" value=0 integer name[24,26] value[23,24]
      value[1]: Whitespace[26,28] value="  "
      value[2]: Dimension[28,31] name="fr" value=1 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: 0fr 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:0fr 1fr}
```

## prints {"mode":"copy"}: code

```
a { grId-tEMplate-Rows:0fr  1fr; }
```
