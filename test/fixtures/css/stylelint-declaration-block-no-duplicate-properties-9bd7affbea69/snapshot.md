## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[17,30] name="color" name[17,22] value[24,30]
      value: Ident[24,30] value="orange"
```

## prints {"mode":"beautify"}: code

```
p {
  color: pink;
  color: orange;
}

```

## prints {"mode":"minify"}: code

```
p{color:orange}
```

## prints {"mode":"copy"}: code

```
p { color: pink; color: orange; }
```
