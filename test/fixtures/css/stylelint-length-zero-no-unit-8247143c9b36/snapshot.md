## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,22|17,18|18,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="padding" name[4,11] value[13,30]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,22] name="vmax" value=0 integer name[18,22] value[17,18]
      value[3]: Whitespace[22,23] value=" "
      value[4]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
      value[5]: Whitespace[26,27] value=" "
      value[6]: Dimension[27,30] name="px" value=3 integer name[28,30] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 1px 0vmax 2px 3px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:1px 0 2px 3px}
```

## prints {"mode":"copy"}: code

```
a { padding: 1px 0vmax 2px 3px; }
```
