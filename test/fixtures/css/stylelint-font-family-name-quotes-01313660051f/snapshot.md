## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] number[17,21]integer whitespace[21,22] dimension[22,26|22,24|24,26]integer delim[26,27] dimension[27,31|27,29|29,31]integer whitespace[31,32] ident[32,37] comma[37,38] whitespace[38,39] ident[39,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="font" name[4,8] value[10,44]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Number[17,21] value=1000 integer value[17,21]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Dimension[22,26] name="px" value=16 integer name[24,26] value[22,24]
      value[5]: Delim[26,27] value="/"
      value[6]: Dimension[27,31] name="px" value=30 integer name[29,31] value[27,29]
      value[7]: Whitespace[31,32] value=" "
      value[8]: Ident[32,37] value="Arial"
      value[9]: Comma[37,38] value=","
      value[10]: Whitespace[38,39] value=" "
      value[11]: Ident[39,44] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    italic 1000 16px/30px Arial,
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic 1000 16px/30px Arial,serif}
```

## prints {"mode":"copy"}: code

```
a { font: italic 1000 16px/30px Arial, serif; }
```
