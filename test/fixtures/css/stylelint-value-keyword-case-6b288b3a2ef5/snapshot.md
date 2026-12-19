## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] number[17,18]integer whitespace[18,19] ident[19,31] whitespace[31,32] ident[32,36] whitespace[36,37] delim[37,38] whitespace[38,39] number[39,40]integer whitespace[40,41] ident[41,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="grid-column" name[4,15] value[17,45]
      value[0]: Number[17,18] value=5 integer value[17,18]
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,31] value="somegridarea"
      value[3]: Whitespace[31,32] value=" "
      value[4]: Ident[32,36] value="SPAN"
      value[5]: Whitespace[36,37] value=" "
      value[6]: Delim[37,38] value="/"
      value[7]: Whitespace[38,39] value=" "
      value[8]: Number[39,40] value=2 integer value[39,40]
      value[9]: Whitespace[40,41] value=" "
      value[10]: Ident[41,45] value="SPAN"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column: 5 somegridarea span / 2 span;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column:5 somegridarea span/2 span}
```

## prints {"mode":"copy"}: code

```
a { grid-column: 5 somegridarea SPAN / 2 SPAN; }
```
