## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] number[17,18]integer whitespace[18,19] ident[19,32] whitespace[32,33] ident[33,37] whitespace[37,38] delim[38,39] whitespace[39,40] number[40,41]integer whitespace[41,42] ident[42,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="grid-column" name[4,15] value[17,46]
      value[0]: Number[17,18] value=5 integer value[17,18]
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,32] value="SOOMEGRIDAREA"
      value[3]: Whitespace[32,33] value=" "
      value[4]: Ident[33,37] value="span"
      value[5]: Whitespace[37,38] value=" "
      value[6]: Delim[38,39] value="/"
      value[7]: Whitespace[39,40] value=" "
      value[8]: Number[40,41] value=2 integer value[40,41]
      value[9]: Whitespace[41,42] value=" "
      value[10]: Ident[42,46] value="span"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column: 5 SOOMEGRIDAREA span / 2 span;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column:5 SOOMEGRIDAREA span/2 span}
```

## prints {"mode":"copy"}: code

```
a { grid-column: 5 SOOMEGRIDAREA span / 2 span; }
```
