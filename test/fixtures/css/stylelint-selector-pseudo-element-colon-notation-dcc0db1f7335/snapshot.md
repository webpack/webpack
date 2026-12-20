## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,20] colon[20,21] whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[13,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="first-line"
    prelude[3]: Whitespace[12,13] value=" "
    declarations: Declaration[15,26] name="color" name[15,20] value[22,26]
      value: Ident[22,26] value="pink"
```

## prints {"mode":"beautify"}: code

```
a:first-line {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:first-line{color:pink}
```

## prints {"mode":"copy"}: code

```
a:first-line { color: pink; }
```
