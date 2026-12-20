## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,23] whitespace[23,24] ident[24,30] whitespace[30,31] dimension[31,35|31,33|33,35]integer delim[35,36] number[36,37]integer whitespace[37,38] ident[38,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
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
      value[4]: Ident[24,30] value="normal"
      value[5]: Whitespace[30,31] value=" "
      value[6]: Dimension[31,35] name="px" value=16 integer name[33,35] value[31,33]
      value[7]: Delim[35,36] value="/"
      value[8]: Number[36,37] value=3 integer value[36,37]
      value[9]: Whitespace[37,38] value=" "
      value[10]: Ident[38,45] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal normal 16px/3 cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:16px/3 cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal normal normal 16px/3 cursive; }
```
