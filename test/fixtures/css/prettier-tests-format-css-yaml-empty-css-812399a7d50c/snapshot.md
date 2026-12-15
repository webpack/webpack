## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,30] block[11,30]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,7] value="---"
    prelude[3]: Whitespace[7,9] value="\n\n"
    prelude[4]: Ident[9,10] value="a"
    prelude[5]: Whitespace[10,11] value=" "
    declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
--- --- a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
--- --- a{color:red}
```

## prints {"mode":"copy"}: code

```
---
---

a {
    color: red;
}

```
