## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] comment[11,23|13,21|11,13]/* whitespace[23,24] dimension[24,27|24,25|25,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="width" name[4,9] value[24,27]
      value: Dimension[24,27] name="em" value=1 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  width: /* 100pix */ 1em;
}

```

## prints {"mode":"minify"}: code

```
a{width:1em}
```

## prints {"mode":"copy"}: code

```
a { width: /* 100pix */ 1em; }
```
