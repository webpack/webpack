## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] comma[22,23] whitespace[23,24] ident[24,29] whitespace[29,30] ident[30,33] whitespace[33,34] ident[34,39] comma[39,40] whitespace[40,41] ident[41,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="font-family" name[4,15] value[17,46]
      value[0]: Ident[17,22] value="Times"
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: Ident[24,29] value="Times"
      value[4]: Whitespace[29,30] value=" "
      value[5]: Ident[30,33] value="New"
      value[6]: Whitespace[33,34] value=" "
      value[7]: Ident[34,39] value="Roman"
      value[8]: Comma[39,40] value=","
      value[9]: Whitespace[40,41] value=" "
      value[10]: Ident[41,46] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    Times,
    Times New Roman,
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Times,Times New Roman,serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Times, Times New Roman, serif; }
```
