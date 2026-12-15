## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,23] whitespace[23,24] number[24,27]integer whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer whitespace[37,38] ident[38,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="font" name[4,8] value[10,45]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,23] value="normal"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Number[24,27] value=400 integer value[24,27]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Dimension[28,31] name="px" value=0 integer name[29,31] value[28,29]
      value[7]: Whitespace[31,32] value=" "
      value[8]: Delim[32,33] value="/"
      value[9]: Whitespace[33,34] value=" "
      value[10]: Dimension[34,37] name="px" value=0 integer name[35,37] value[34,35]
      value[11]: Whitespace[37,38] value=" "
      value[12]: Ident[38,45] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal 400 0px / 0px cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:400 0px/0px cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal normal 400 0px / 0px cursive; }
```
