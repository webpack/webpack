## tokenizes: tokens

```
ident[0,2] comma[2,3] whitespace[3,4] ident[4,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,10] ident[10,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: QualifiedRule[0,9] block[7,9]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Ident[4,6] value="ol"
    prelude[4]: Whitespace[6,7] value=" "
  rules[1]: QualifiedRule[10,15] block[13,15]
    prelude[0]: Ident[10,12] value="ul"
    prelude[1]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
ul,
ol {
}
ul {
}

```

## prints {"mode":"copy"}: code

```
ul, ol {} ul {}
```
