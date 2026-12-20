## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] number[9,10]integer semicolon[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,10] name="top" name[4,7] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[12,22] name="color" name[12,17] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;top:0}
```

## prints {"mode":"copy"}: code

```
a { top: 0; color: red; }
```
