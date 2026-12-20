## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,37] whitespace[37,38] dimension[38,40|38,39|39,40]integer whitespace[40,41] ident[41,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="-webkit-animation" name[4,21] value[23,45]
      value[0]: Ident[23,37] value="animation-name"
      value[1]: Whitespace[37,38] value=" "
      value[2]: Dimension[38,40] name="s" value=3 integer name[39,40] value[38,39]
      value[3]: Whitespace[40,41] value=" "
      value[4]: Ident[41,45] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: animation-name 3s ease;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:animation-name 3s}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation: animation-name 3s ease; }
```
