## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,28] semicolon[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] ident[37,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="COlOr" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[17,28] name="coLOR" name[17,22] value[24,28]
      value: Ident[24,28] value="pink"
    declarations[2]: Declaration[30,42] name="color" name[30,35] value[37,41]
      value: Ident[37,41] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  color: pink;
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink}
```

## prints {"mode":"copy"}: code

```
a { COlOr: pink; coLOR: pink; color: pink }
```
