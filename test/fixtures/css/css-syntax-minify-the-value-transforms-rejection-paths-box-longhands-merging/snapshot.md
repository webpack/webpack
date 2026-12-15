## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,21] whitespace[21,22] dimension[22,24|22,23|23,24]integer semicolon[24,25] ident[25,58] colon[58,59] ident[59,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[1,68]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="-webkit-animation" name[2,19] value[20,24]
      value[0]: Ident[20,21] value="x"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Dimension[22,24] name="s" value=1 integer name[23,24] value[22,23]
    declarations[1]: Declaration[25,67] name="-webkit-animation-iteration-count" name[25,58] value[59,67]
      value: Ident[59,67] value="infinite"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: x 1s;
  -webkit-animation-iteration-count: infinite;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:x 1s infinite}
```

## prints {"mode":"copy"}: code

```
a{-webkit-animation:x 1s;-webkit-animation-iteration-count:infinite}
```
