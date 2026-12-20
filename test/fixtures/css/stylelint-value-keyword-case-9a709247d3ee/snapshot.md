## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] comment[11,22|13,20|11,13]/* whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="width" name[4,9] value[23,26]
      value: Dimension[23,26] name="em" value=1 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  width: /* BLOCK */ 1em;
}

```

## prints {"mode":"minify"}: code

```
a{width:1em}
```

## prints {"mode":"copy"}: code

```
a { width: /* BLOCK */ 1em; }
```
