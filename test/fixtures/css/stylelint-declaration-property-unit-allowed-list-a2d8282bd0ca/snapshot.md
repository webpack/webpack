## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,30] colon[30,31] whitespace[31,32] dimension[32,34|32,33|33,34]integer semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="-webkit-animation-duration" name[4,30] value[32,34]
      value: Dimension[32,34] name="s" value=3 integer name[33,34] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation-duration: 3s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation-duration:3s}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation-duration: 3s; }
```
