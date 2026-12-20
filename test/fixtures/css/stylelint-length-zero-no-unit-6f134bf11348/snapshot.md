## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,23] whitespace[23,24] number[24,27]integer whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] delim[32,33] dimension[33,36|33,34|34,36]integer whitespace[36,37] ident[37,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="font" name[4,8] value[10,44]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,23] value="normal"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Number[24,27] value=400 integer value[24,27]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Dimension[28,31] name="px" value=0 integer name[29,31] value[28,29]
      value[7]: Whitespace[31,32] value=" "
      value[8]: Delim[32,33] value="/"
      value[9]: Dimension[33,36] name="px" value=0 integer name[34,36] value[33,34]
      value[10]: Whitespace[36,37] value=" "
      value[11]: Ident[37,44] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal 400 0px /0px cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:400 0px/0px cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal normal 400 0px /0px cursive; }
```
