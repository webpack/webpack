## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,27] whitespace[27,28] ident[28,34] whitespace[34,35] dimension[35,39|35,37|37,39]integer delim[39,40] number[40,41]integer whitespace[41,42] ident[42,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="font" name[4,8] value[10,49]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,27] value="small-caps"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,34] value="bolder"
      value[5]: Whitespace[34,35] value=" "
      value[6]: Dimension[35,39] name="px" value=16 integer name[37,39] value[35,37]
      value[7]: Delim[39,40] value="/"
      value[8]: Number[40,41] value=3 integer value[40,41]
      value[9]: Whitespace[41,42] value=" "
      value[10]: Ident[42,49] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic small-caps bolder 16px/3 cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic small-caps bolder 16px/3 cursive}
```

## prints {"mode":"copy"}: code

```
a { font: italic small-caps bolder 16px/3 cursive; }
```
