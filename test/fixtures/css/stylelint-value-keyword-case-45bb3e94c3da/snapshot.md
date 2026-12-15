## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] number[15,16]integer whitespace[16,17] ident[17,29] whitespace[29,30] ident[30,34] whitespace[34,35] delim[35,36] whitespace[36,37] number[37,38]integer whitespace[38,39] ident[39,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="grid-area" name[4,13] value[15,43]
      value[0]: Number[15,16] value=5 integer value[15,16]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,29] value="somegridarea"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,34] value="SPAN"
      value[5]: Whitespace[34,35] value=" "
      value[6]: Delim[35,36] value="/"
      value[7]: Whitespace[36,37] value=" "
      value[8]: Number[37,38] value=2 integer value[37,38]
      value[9]: Whitespace[38,39] value=" "
      value[10]: Ident[39,43] value="SPAN"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: 5 somegridarea span / 2 span;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:5 somegridarea SPAN/2 SPAN}
```

## prints {"mode":"copy"}: code

```
a { grid-area: 5 somegridarea SPAN / 2 SPAN; }
```
