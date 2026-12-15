## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="padding" name[4,11] value[13,26]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Number[17,18] value=0 integer value[17,18]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Dimension[19,22] name="px" value=2 integer name[20,22] value[19,20]
      value[5]: Whitespace[22,23] value=" "
      value[6]: Dimension[23,26] name="px" value=3 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 1px 0 2px 3px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:1px 0 2px 3px}
```

## prints {"mode":"copy"}: code

```
a { padding: 1px 0 2px 3px; }
```
