## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number whitespace[24,25] dimension[25,27|25,26|26,27]integer whitespace[27,28] ident[28,35] comma[35,36] ident[36,41] whitespace[41,42] dimension[42,44|42,43|43,44]integer whitespace[44,45] dimension[45,47|45,46|46,47]integer right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="transition" name[2,12] value[13,47]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.3 name[23,24] value[21,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,27] name="s" value=0 integer name[26,27] value[25,26]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Ident[28,35] value="ease-in"
      value[7]: Comma[35,36] value=","
      value[8]: Ident[36,41] value="color"
      value[9]: Whitespace[41,42] value=" "
      value[10]: Dimension[42,44] name="s" value=1 integer name[43,44] value[42,43]
      value[11]: Whitespace[44,45] value=" "
      value[12]: Dimension[45,47] name="s" value=0 integer name[46,47] value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    opacity 0.3s 0s ease-in,
    color 1s 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.3s ease-in,color 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .3s 0s ease-in,color 1s 0s}
```
