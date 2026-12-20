## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[14,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,13] value="first-line"
    prelude[4]: Whitespace[13,14] value=" "
    declarations: Declaration[16,27] name="color" name[16,21] value[23,27]
      value: Ident[23,27] value="pink"
```

## prints {"mode":"beautify"}: code

```
a::first-line {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:first-line{color:pink}
```

## prints {"mode":"copy"}: code

```
a::first-line { color: pink; }
```
