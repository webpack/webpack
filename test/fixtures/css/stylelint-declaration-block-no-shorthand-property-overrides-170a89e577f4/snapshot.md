## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] function[18,22|18,21] string[22,31|23,30] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] ident[34,40] colon[40,41] whitespace[41,42] dimension[42,45|42,43|43,45]integer whitespace[45,46] ident[46,51] whitespace[51,52] ident[52,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,32] name="border-image" name[4,16] value[18,32]
      value: Function[18,32] name="url" name[18,21]
        value: String[22,31] value="foo.png" value[23,30]
    declarations[1]: Declaration[34,57] name="border" name[34,40] value[42,57]
      value[0]: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
      value[1]: Whitespace[45,46] value=" "
      value[2]: Ident[46,51] value="solid"
      value[3]: Whitespace[51,52] value=" "
      value[4]: Ident[52,57] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  border-image: url("foo.png");
  border: 1px solid black;
}

```

## prints {"mode":"minify"}: code

```
a{border-image:url(foo.png);border:1px solid#000}
```

## prints {"mode":"copy"}: code

```
a { border-image: url("foo.png"); border: 1px solid black; }
```
