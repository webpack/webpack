## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,38] colon[38,39] whitespace[39,40] ident[40,49] semicolon[49,50] whitespace[50,51] ident[51,61] colon[61,62] whitespace[62,63] url[63,76|67,75] semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[2,80]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,79] name="media" name[5,10] block[19,79]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: SimpleBlock[11,18] value="("
        value: Ident[12,17] value="color"
      prelude[2]: Whitespace[18,19] value=" "
      declarations[0]: Declaration[21,49] name="background-repeat" name[21,38] value[40,49]
        value: Ident[40,49] value="no-repeat"
      declarations[1]: Declaration[51,76] name="background" name[51,61] value[63,76]
        value: Url[63,76] value="lion.png" value[67,75]
```

## prints {"mode":"beautify"}: code

```
a {
  @media (color) {
    background-repeat: no-repeat;
    background: url(lion.png);
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media (color){background-repeat:no-repeat;background:url(lion.png)}}
```

## prints {"mode":"copy"}: code

```
a { @media (color) { background-repeat: no-repeat; background: url(lion.png); }}
```
