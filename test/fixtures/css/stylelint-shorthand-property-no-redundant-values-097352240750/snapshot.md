## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] number[19,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] number[23,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] number[27,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="border-radius" name[4,17] value[19,28]
      value[0]: Number[19,20] value=0 integer value[19,20]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Delim[21,22] value="/"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Number[23,24] value=0 integer value[23,24]
      value[5]: Whitespace[24,25] value=" "
      value[6]: Delim[25,26] value="/"
      value[7]: Whitespace[26,27] value=" "
      value[8]: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 0 / 0 / 0;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:0/0/0}
```

## prints {"mode":"copy"}: code

```
a { border-radius: 0 / 0 / 0; }
```
