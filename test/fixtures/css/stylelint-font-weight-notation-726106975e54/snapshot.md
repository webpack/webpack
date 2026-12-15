## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer delim[28,29] number[29,30]integer whitespace[30,31] ident[31,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="font" name[4,8] value[10,38]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,23] value="normal"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Dimension[24,28] name="px" value=16 integer name[26,28] value[24,26]
      value[5]: Delim[28,29] value="/"
      value[6]: Number[29,30] value=3 integer value[29,30]
      value[7]: Whitespace[30,31] value=" "
      value[8]: Ident[31,38] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal 16px/3 cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:16px/3 cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal normal 16px/3 cursive; }
```
