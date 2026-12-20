## tokenizes: tokens

```
ident[0,3] whitespace[3,7] ident[7,10] whitespace[10,14] ident[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,35] block[16,35]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,7] value="\n\n\n\n"
    prelude[2]: Ident[7,10] value="---"
    prelude[3]: Whitespace[10,14] value="\n\n\n\n"
    prelude[4]: Ident[14,15] value="a"
    prelude[5]: Whitespace[15,16] value=" "
    declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
      value: Ident[29,32] value="red"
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
