## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[19,35]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,18] value="placeholder"
    prelude[4]: Whitespace[18,19] value=" "
    declarations: Declaration[21,32] name="color" name[21,26] value[28,32]
      value: Ident[28,32] value="pink"
```

## prints {"mode":"beautify"}: code

```
input::placeholder {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
input::placeholder{color:pink}
```

## prints {"mode":"copy"}: code

```
input::placeholder { color: pink; }
```
