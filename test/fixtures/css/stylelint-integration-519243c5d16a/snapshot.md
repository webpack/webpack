## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] ident[24,31] whitespace[31,32] dimension[32,34|32,33|33,34]integer semicolon[34,35] whitespace[35,36] ident[36,46] colon[46,47] whitespace[47,48] ident[48,55] whitespace[55,56] dimension[56,58|56,57|57,58]integer semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[2,61]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="-webkit-transition" name[4,22] value[24,34]
      value[0]: Ident[24,31] value="opacity"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Dimension[32,34] name="s" value=1 integer name[33,34] value[32,33]
    declarations[1]: Declaration[36,58] name="transition" name[36,46] value[48,58]
      value[0]: Ident[48,55] value="opacity"
      value[1]: Whitespace[55,56] value=" "
      value[2]: Dimension[56,58] name="s" value=1 integer name[57,58] value[56,57]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition: opacity 1s;
  transition: opacity 1s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition:opacity 1s;transition:opacity 1s}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition: opacity 1s; transition: opacity 1s; }
```
