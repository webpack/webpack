## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer whitespace[14,15] ident[15,21] whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="font" name[4,8] value[10,26]
      value[0]: Dimension[10,14] name="px" value=16 integer name[12,14] value[10,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,21] value="medium"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,26] value="math"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 16px medium math;
}

```

## prints {"mode":"minify"}: code

```
a{font:16px medium math}
```

## prints {"mode":"copy"}: code

```
a { font: 16px medium math; }
```
