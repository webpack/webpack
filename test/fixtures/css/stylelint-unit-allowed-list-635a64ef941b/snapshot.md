## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] ident[29,34] comma[34,35] whitespace[35,36] dimension[36,40|36,38|38,40]integer whitespace[40,41] dimension[41,45|41,43|43,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="background-position" name[4,23] value[25,45]
      value[0]: Ident[25,28] value="top"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Ident[29,34] value="right"
      value[3]: Comma[34,35] value=","
      value[4]: Whitespace[35,36] value=" "
      value[5]: Dimension[36,40] name="px" value=10 integer name[38,40] value[36,38]
      value[6]: Whitespace[40,41] value=" "
      value[7]: Dimension[41,45] name="px" value=20 integer name[43,45] value[41,43]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    top right,
    10px 20px;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:100%0%,10px 20px}
```

## prints {"mode":"copy"}: code

```
a { background-position: top right, 10px 20px; }
```
