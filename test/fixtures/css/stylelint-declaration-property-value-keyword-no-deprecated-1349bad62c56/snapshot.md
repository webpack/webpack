## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,24] colon[24,25] whitespace[25,26] comment[26,35|28,33|26,28]/* ident[35,40] comment[40,49|42,47|40,42]/* semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="text-decoration-line" name[4,24] value[35,40]
      value: Ident[35,40] value="blink"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration-line: /* foo */ blink /* bar */;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration-line:blink}
```

## prints {"mode":"copy"}: code

```
a { text-decoration-line: /* foo */blink/* bar */; }
```
