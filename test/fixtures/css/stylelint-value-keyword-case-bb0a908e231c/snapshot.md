## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] number[15,16]integer whitespace[16,17] ident[17,30] whitespace[30,31] ident[31,35] whitespace[35,36] delim[36,37] whitespace[37,38] number[38,39]integer whitespace[39,40] ident[40,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="grid-area" name[4,13] value[15,44]
      value[0]: Number[15,16] value=5 integer value[15,16]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,30] value="SOOMEGRIDAREA"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Ident[31,35] value="span"
      value[5]: Whitespace[35,36] value=" "
      value[6]: Delim[36,37] value="/"
      value[7]: Whitespace[37,38] value=" "
      value[8]: Number[38,39] value=2 integer value[38,39]
      value[9]: Whitespace[39,40] value=" "
      value[10]: Ident[40,44] value="span"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: 5 SOOMEGRIDAREA span / 2 span;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:5 SOOMEGRIDAREA span/2 span}
```

## prints {"mode":"copy"}: code

```
a { grid-area: 5 SOOMEGRIDAREA span / 2 span; }
```
