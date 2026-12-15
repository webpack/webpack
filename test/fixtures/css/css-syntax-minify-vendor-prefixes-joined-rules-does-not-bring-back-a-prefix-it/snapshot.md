## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,37] colon[37,38] dimension[38,41|38,39|39,41]integer semicolon[41,42] ident[42,55] colon[55,56] dimension[56,59|56,57|57,59]integer right-curly-bracket[59,60] right-curly-bracket[60,61] at-keyword[61,67|62,67] whitespace[67,68] ident[68,74] left-curly-bracket[74,75] ident[75,76] left-curly-bracket[76,77] ident[77,82] colon[82,83] ident[83,86] right-curly-bracket[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules[0]: AtRule[0,61] name="media" name[1,6] block[13,61]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,60] block[15,60]
      prelude: Ident[14,15] value="a"
      declarations[0]: Declaration[16,41] name="-webkit-border-radius" name[16,37] value[38,41]
        value: Dimension[38,41] name="px" value=5 integer name[39,41] value[38,39]
      declarations[1]: Declaration[42,59] name="border-radius" name[42,55] value[56,59]
        value: Dimension[56,59] name="px" value=5 integer name[57,59] value[56,57]
  rules[1]: AtRule[61,88] name="media" name[62,67] block[74,88]
    prelude[0]: Whitespace[67,68] value=" "
    prelude[1]: Ident[68,74] value="screen"
    rules: QualifiedRule[75,87] block[76,87]
      prelude: Ident[75,76] value="b"
      declarations: Declaration[77,86] name="color" name[77,82] value[83,86]
        value: Ident[83,86] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    -webkit-border-radius: 5px;
    border-radius: 5px;
  }
}
@media screen {
  b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{a{-webkit-border-radius:5px;border-radius:5px}b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media screen{a{border-radius:5px}b{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{a{-webkit-border-radius:5px;border-radius:5px}}@media screen{b{color:red}}
```
