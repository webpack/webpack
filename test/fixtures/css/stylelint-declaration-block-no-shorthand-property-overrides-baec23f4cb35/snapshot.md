## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] function[25,29|25,28] string[29,38|30,37] right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] ident[41,47] colon[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer whitespace[52,53] ident[53,58] whitespace[58,59] ident[59,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,39] name="border-image-source" name[4,23] value[25,39]
      value: Function[25,39] name="url" name[25,28]
        value: String[29,38] value="foo.png" value[30,37]
    declarations[1]: Declaration[41,64] name="border" name[41,47] value[49,64]
      value[0]: Dimension[49,52] name="px" value=1 integer name[50,52] value[49,50]
      value[1]: Whitespace[52,53] value=" "
      value[2]: Ident[53,58] value="solid"
      value[3]: Whitespace[58,59] value=" "
      value[4]: Ident[59,64] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  border-image-source: url("foo.png");
  border: 1px solid black;
}

```

## prints {"mode":"minify"}: code

```
a{border-image-source:url(foo.png);border:1px solid#000}
```

## prints {"mode":"copy"}: code

```
a { border-image-source: url("foo.png"); border: 1px solid black; }
```
