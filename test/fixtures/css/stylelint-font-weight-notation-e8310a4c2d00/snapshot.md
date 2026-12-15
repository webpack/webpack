## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,27] whitespace[27,28] ident[28,35] whitespace[35,36] dimension[36,40|36,38|38,40]integer delim[40,41] number[41,42]integer whitespace[42,43] ident[43,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="font" name[4,8] value[10,50]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,27] value="small-caps"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,35] value="lighter"
      value[5]: Whitespace[35,36] value=" "
      value[6]: Dimension[36,40] name="px" value=16 integer name[38,40] value[36,38]
      value[7]: Delim[40,41] value="/"
      value[8]: Number[41,42] value=3 integer value[41,42]
      value[9]: Whitespace[42,43] value=" "
      value[10]: Ident[43,50] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic small-caps lighter 16px/3 cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic small-caps lighter 16px/3 cursive}
```

## prints {"mode":"copy"}: code

```
a { font: italic small-caps lighter 16px/3 cursive; }
```
