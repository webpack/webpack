## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,25] semicolon[25,26] ident[26,38] colon[38,39] ident[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-area" name[2,11] value[12,25]
      value: Ident[12,25] value="abcdefghijklm"
    declarations[1]: Declaration[26,40] name="grid-row-end" name[26,38] value[39,40]
      value: Ident[39,40] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: abcdefghijklm;
  grid-row-end: b;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:abcdefghijklm;grid-row-end:b}
```

## prints {"mode":"copy"}: code

```
a{grid-area:abcdefghijklm;grid-row-end:b}
```
