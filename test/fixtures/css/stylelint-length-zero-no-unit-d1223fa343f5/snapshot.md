## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,23] whitespace[23,24] number[24,27]integer whitespace[27,28] number[28,29]integer whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] ident[36,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="font" name[4,8] value[10,43]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,23] value="normal"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Number[24,27] value=400 integer value[24,27]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Number[28,29] value=0 integer value[28,29]
      value[7]: Whitespace[29,30] value=" "
      value[8]: Delim[30,31] value="/"
      value[9]: Whitespace[31,32] value=" "
      value[10]: Dimension[32,35] name="px" value=0 integer name[33,35] value[32,33]
      value[11]: Whitespace[35,36] value=" "
      value[12]: Ident[36,43] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal 400 0 / 0px cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:normal normal 400 0/0px cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal normal 400 0 / 0px cursive; }
```
