## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] comment[13,26|15,24|13,15]/* semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="top" name[4,7] value[9,12]
      value: Dimension[9,12] name="px" value=0 integer name[10,12] value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0px /* comment */;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}
```

## prints {"mode":"copy"}: code

```
a { top: 0px /* comment */; }
```
