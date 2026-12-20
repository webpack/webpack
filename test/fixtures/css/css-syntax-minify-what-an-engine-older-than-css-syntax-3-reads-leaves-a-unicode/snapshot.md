## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] ident[23,24] semicolon[24,25] ident[25,38] colon[38,39] ident[39,40] number[40,45]integer number[45,50]integer right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="font-face" name[1,10] block[10,51]
    declarations[0]: Declaration[11,24] name="font-family" name[11,22] value[23,24]
      value: Ident[23,24] value="x"
    declarations[1]: Declaration[25,50] name="unicode-range" name[25,38] value[39,50]
      value[0]: Ident[39,40] value="U"
      value[1]: Number[40,45] value=131 integer value[40,45]
      value[2]: Number[45,50] value=-140 integer value[45,50]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: x;
  unicode-range: U+0131-0140;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:x;unicode-range:U+131-140}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
@font-face{font-family:x;unicode-range:U+131-140}
```

## prints {"mode":"copy"}: code

```
@font-face{font-family:x;unicode-range:U+0131-0140}
```
