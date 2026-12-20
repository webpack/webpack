## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,22] colon[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] ident[28,33] whitespace[33,34] ident[34,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,46] name="border" name[16,22] value[24,46]
      value[0]: Dimension[24,27] name="px" value=5 integer name[25,27] value[24,25]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,33] value="solid"
      value[3]: Whitespace[33,34] value=" "
      value[4]: Ident[34,46] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  border: 5px solid currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;border:5px solid}
```

## prints {"mode":"copy"}: code

```
a { color: red; border: 5px solid currentcolor; }
```
