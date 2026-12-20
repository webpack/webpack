## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] number[14,15]integer whitespace[15,16] ident[16,28] whitespace[28,29] ident[29,33] whitespace[33,34] delim[34,35] whitespace[35,36] number[36,37]integer whitespace[37,38] ident[38,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="grid-row" name[4,12] value[14,42]
      value[0]: Number[14,15] value=5 integer value[14,15]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,28] value="somegridarea"
      value[3]: Whitespace[28,29] value=" "
      value[4]: Ident[29,33] value="SPAN"
      value[5]: Whitespace[33,34] value=" "
      value[6]: Delim[34,35] value="/"
      value[7]: Whitespace[35,36] value=" "
      value[8]: Number[36,37] value=2 integer value[36,37]
      value[9]: Whitespace[37,38] value=" "
      value[10]: Ident[38,42] value="SPAN"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 5 somegridarea span / 2 span;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:5 somegridarea span/2 span}
```

## prints {"mode":"copy"}: code

```
a { grid-row: 5 somegridarea SPAN / 2 SPAN; }
```
