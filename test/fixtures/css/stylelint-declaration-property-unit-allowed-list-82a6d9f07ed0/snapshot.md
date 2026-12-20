## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,30] colon[30,31] whitespace[31,32] dimension[32,37|32,35|35,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="-webkit-animation-duration" name[4,30] value[32,37]
      value: Dimension[32,37] name="ms" value=300 integer name[35,37] value[32,35]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation-duration: 300ms;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation-duration:.3s}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation-duration: 300ms; }
```
