## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,23] colon[23,24] whitespace[24,25] percentage[25,28|25,27]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,28] name="opacity" name[16,23] value[25,28]
      value: Percentage[25,28] value=30 integer value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  opacity: 30%;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;opacity:.3}
```

## prints {"mode":"copy"}: code

```
a { color: red; opacity: 30%; }
```
