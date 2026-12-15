## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="margin" name[2,8] value[9,28]
      value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
      value[7]: Whitespace[24,25] value=" "
      value[8]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px 1px 1px 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 1px 1px 1px 1px}
```

## prints {"mode":"copy"}: code

```
a{margin:1px 1px 1px 1px 1px}
```
