## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,41] semicolon[41,42] whitespace[42,43] ident[43,59] colon[59,60] whitespace[60,61] ident[61,67] whitespace[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[2,69]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,26] name="background-color" name[4,20] value[22,26]
      value: Ident[22,26] value="pink"
    declarations[1]: Declaration[28,41] name="color" name[28,33] value[35,41]
      value: Ident[35,41] value="orange"
    declarations[2]: Declaration[43,68] name="background-color" name[43,59] value[61,67]
      value: Ident[61,67] value="orange"
```

## prints {"mode":"beautify"}: code

```
p {
  background-color: pink;
  color: orange;
  background-color: orange;
}

```

## prints {"mode":"minify"}: code

```
p{color:orange;background-color:orange}
```

## prints {"mode":"copy"}: code

```
p { background-color: pink; color: orange; background-color: orange }
```
