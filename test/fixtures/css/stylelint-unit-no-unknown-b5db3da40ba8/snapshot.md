## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,28] colon[28,29] whitespace[29,30] dimension[30,35|30,32|32,35]integer semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="-webkit-transition-delay" name[4,28] value[30,35]
      value: Dimension[30,35] name="pix" value=10 integer name[32,35] value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition-delay: 10pix;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition-delay:10pix}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition-delay: 10pix; }
```
