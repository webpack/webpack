## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,21] whitespace[21,22] dimension[22,26|22,24|24,26]integer delim[26,27] number[27,28]integer whitespace[28,29] ident[29,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="font" name[4,8] value[10,36]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,21] value="bold"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Dimension[22,26] name="px" value=16 integer name[24,26] value[22,24]
      value[5]: Delim[26,27] value="/"
      value[6]: Number[27,28] value=3 integer value[27,28]
      value[7]: Whitespace[28,29] value=" "
      value[8]: Ident[29,36] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal bold 16px/3 cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:700 16px/3 cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal bold 16px/3 cursive; }
```
