## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,14] whitespace[14,15] dimension[15,20|15,17|17,20]integer whitespace[20,21] dimension[21,25|21,23|23,25]integer delim[25,26] number[26,27]integer whitespace[27,28] ident[28,33] semicolon[33,34] ident[34,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,33] name="font" name[2,6] value[7,33]
      value[0]: Ident[7,14] value="oblique"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,20] name="deg" value=10 integer name[17,20] value[15,17]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,25] name="px" value=12 integer name[23,25] value[21,23]
      value[5]: Delim[25,26] value="/"
      value[6]: Number[26,27] value=1 integer value[26,27]
      value[7]: Whitespace[27,28] value=" "
      value[8]: Ident[28,33] value="serif"
    declarations[1]: Declaration[34,47] name="line-height" name[34,45] value[46,47]
      value: Number[46,47] value=2 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  font: oblique 10deg 12px/1 serif;
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
a{font:oblique 10deg 12px/2 serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:oblique 10deg 12px/2 serif}
```

## prints {"mode":"copy"}: code

```
a{font:oblique 10deg 12px/1 serif;line-height:2}
```
