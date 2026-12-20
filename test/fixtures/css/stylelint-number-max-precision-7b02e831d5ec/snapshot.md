## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] comment[13,28|15,26|13,15]/* semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="top" name[4,7] value[9,12]
      value: Dimension[9,12] name="px" value=3 integer name[10,12] value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 3px /* 3.12345px */;
}

```

## prints {"mode":"minify"}: code

```
a{top:3px}
```

## prints {"mode":"copy"}: code

```
a { top: 3px /* 3.12345px */; }
```
