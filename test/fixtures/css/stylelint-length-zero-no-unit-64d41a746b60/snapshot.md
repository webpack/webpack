## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,23] whitespace[23,24] number[24,27]integer whitespace[27,28] dimension[28,32|28,30|30,32]integer whitespace[32,33] delim[33,34] whitespace[34,35] dimension[35,38|35,36|36,38]integer whitespace[38,39] ident[39,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="font" name[4,8] value[10,46]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,23] value="normal"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Number[24,27] value=400 integer value[24,27]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Dimension[28,32] name="px" value=16 integer name[30,32] value[28,30]
      value[7]: Whitespace[32,33] value=" "
      value[8]: Delim[33,34] value="/"
      value[9]: Whitespace[34,35] value=" "
      value[10]: Dimension[35,38] name="px" value=0 integer name[36,38] value[35,36]
      value[11]: Whitespace[38,39] value=" "
      value[12]: Ident[39,46] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal 400 16px / 0px cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:400 16px/0px cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal normal 400 16px / 0px cursive; }
```
