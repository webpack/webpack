## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,18|9,17] dimension[18,22|18,20|20,22]integer delim[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="top" name[4,7] value[9,29]
      value: Function[9,29] name="rem-calc" name[9,17]
        value[0]: Dimension[18,22] name="px" value=10 integer name[20,22] value[18,20]
        value[1]: Delim[22,23] value="+"
        value[2]: Whitespace[23,24] value=" "
        value[3]: Dimension[24,28] name="px" value=10 integer name[26,28] value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  top: rem-calc(10px+ 10px);
}

```

## prints {"mode":"minify"}: code

```
a{top:rem-calc(10px+ 10px)}
```

## prints {"mode":"copy"}: code

```
a { top: rem-calc(10px+ 10px); }
```
