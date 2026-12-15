## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer whitespace[16,17] dimension[17,21|17,19|19,21]integer whitespace[21,22] dimension[22,26|22,24|24,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="margin" name[4,10] value[12,26]
      value[0]: Dimension[12,16] name="px" value=-1 integer name[14,16] value[12,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,21] name="px" value=-1 integer name[19,21] value[17,19]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Dimension[22,26] name="px" value=-1 integer name[24,26] value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: -1px -1px -1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:-1px}
```

## prints {"mode":"copy"}: code

```
a { margin: -1px -1px -1px; }
```
