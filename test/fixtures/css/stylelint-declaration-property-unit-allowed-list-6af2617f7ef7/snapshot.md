## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,29|25,26|26,29]integer whitespace[29,30] percentage[30,33|30,32]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="background-position" name[4,23] value[25,33]
      value[0]: Dimension[25,29] name="rem" value=5 integer name[26,29] value[25,26]
      value[1]: Whitespace[29,30] value=" "
      value[2]: Percentage[30,33] value=45 integer value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 5rem 45%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:5rem 45%}
```

## prints {"mode":"copy"}: code

```
a { background-position: 5rem 45%; }
```
