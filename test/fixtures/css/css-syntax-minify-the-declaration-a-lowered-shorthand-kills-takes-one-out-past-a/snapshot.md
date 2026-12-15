## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,26] semicolon[26,27] delim[27,28] whitespace[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] ident[37,52] colon[52,53] ident[53,62] whitespace[62,63] ident[63,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: QualifiedRule[0,70] block[1,70]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="text-decoration" name[2,17] value[18,26]
      value: Ident[18,26] value="overline"
    declarations[1]: Declaration[37,69] name="text-decoration" name[37,52] value[53,69]
      value[0]: Ident[53,62] value="underline"
      value[1]: Whitespace[62,63] value=" "
      value[2]: Ident[63,69] value="dotted"
    rules: QualifiedRule[27,37] block[30,37]
      prelude[0]: Delim[27,28] value="&"
      prelude[1]: Whitespace[28,29] value=" "
      prelude[2]: Ident[29,30] value="b"
      declarations: Declaration[31,36] name="top" name[31,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: overline;
  & b {
    top: 0;
  }
  text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:overline;& b{top:0}text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{& b{top:0}text-decoration:underline;text-decoration-style:dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:overline;& b{top:0}text-decoration:underline dotted}
```
