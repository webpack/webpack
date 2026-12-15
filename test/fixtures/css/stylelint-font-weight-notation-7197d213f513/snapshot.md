## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer delim[29,30] number[30,31]integer whitespace[31,32] ident[32,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="font" name[4,8] value[10,39]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,24] value="lighter"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,29] name="px" value=16 integer name[27,29] value[25,27]
      value[5]: Delim[29,30] value="/"
      value[6]: Number[30,31] value=3 integer value[30,31]
      value[7]: Whitespace[31,32] value=" "
      value[8]: Ident[32,39] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal lighter 16px/3 cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:lighter 16px/3 cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal lighter 16px/3 cursive; }
```
