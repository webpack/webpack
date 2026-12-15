## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,28] semicolon[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] ident[37,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[17,28] name="color" name[17,22] value[24,28]
      value: Ident[24,28] value="pink"
    declarations[2]: Declaration[30,44] name="color" name[30,35] value[37,43]
      value: Ident[37,43] value="orange"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  color: pink;
  color: orange;
}

```

## prints {"mode":"minify"}: code

```
a{color:orange}
```

## prints {"mode":"copy"}: code

```
a { color: pink; color: pink; color: orange }
```
