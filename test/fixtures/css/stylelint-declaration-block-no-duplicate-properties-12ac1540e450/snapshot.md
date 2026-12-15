## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] ident[17,27] colon[27,28] whitespace[28,29] ident[29,35] semicolon[35,36] whitespace[36,37] ident[37,42] colon[42,43] whitespace[43,44] ident[44,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[17,35] name="background" name[17,27] value[29,35]
      value: Ident[29,35] value="orange"
    declarations[2]: Declaration[37,51] name="color" name[37,42] value[44,50]
      value: Ident[44,50] value="orange"
```

## prints {"mode":"beautify"}: code

```
p {
  color: pink;
  background: orange;
  color: orange;
}

```

## prints {"mode":"minify"}: code

```
p{color:orange;background:orange}
```

## prints {"mode":"copy"}: code

```
p { color: pink; background: orange; color: orange }
```
