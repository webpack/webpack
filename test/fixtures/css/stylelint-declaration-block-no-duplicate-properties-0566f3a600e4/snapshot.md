## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,27] name="color" name[16,21] value[23,27]
      value: Ident[23,27] value="blue"
```

## prints {"mode":"beautify"}: code

```
p {
  color: red;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
p{color:blue}
```

## prints {"mode":"copy"}: code

```
p { color: red; color: blue; }
```
