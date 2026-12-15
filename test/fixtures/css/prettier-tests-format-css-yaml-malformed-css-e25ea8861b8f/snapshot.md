## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,8] ident[8,12] whitespace[12,14] ident[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[16,35]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,7] value="aaa"
    prelude[3]: Whitespace[7,8] value="\n"
    prelude[4]: Ident[8,12] value="b---"
    prelude[5]: Whitespace[12,14] value="\n\n"
    prelude[6]: Ident[14,15] value="a"
    prelude[7]: Whitespace[15,16] value=" "
    declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
--- aaa b--- a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
--- aaa b--- a{color:red}
```

## prints {"mode":"copy"}: code

```
---
aaa
b---

a {
    color: red;
}
```
