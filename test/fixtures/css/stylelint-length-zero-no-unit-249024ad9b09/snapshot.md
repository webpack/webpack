## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,23] whitespace[23,24] number[24,27]integer whitespace[27,28] dimension[28,33|28,31|31,33]number whitespace[33,34] ident[34,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="font" name[4,8] value[10,41]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,23] value="normal"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Number[24,27] value=400 integer value[24,27]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Dimension[28,33] name="em" value=1.2 name[31,33] value[28,31]
      value[7]: Whitespace[33,34] value=" "
      value[8]: Ident[34,41] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal 400 1.2em cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:400 1.2em cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal normal 400 1.2em cursive; }
```
