## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] dimension[14,18|14,16|16,18]integer whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="margin" name[4,10] value[12,26]
      value[0]: Number[12,13] value=0 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,18] name="em" value=10 integer name[16,18] value[14,16]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Dimension[19,22] name="em" value=5 integer name[20,22] value[19,20]
      value[5]: Whitespace[22,23] value=" "
      value[6]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 10em 5em 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 10em 5em 2px}
```

## prints {"mode":"copy"}: code

```
a { margin: 0 10em 5em 2px; }
```
