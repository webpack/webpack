## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,26] colon[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,31] name="margin-top" name[16,26] value[28,31]
      value: Dimension[28,31] name="px" value=0 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  margin-top: 0px;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;margin-top:0}
```

## prints {"mode":"copy"}: code

```
a { color: red; margin-top: 0px; }
```
