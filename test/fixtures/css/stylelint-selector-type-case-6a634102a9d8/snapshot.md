## tokenizes: tokens

```
ident[0,4] whitespace[4,5] ident[5,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,20] colon[20,21] whitespace[21,22] ident[22,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[14,28]
    prelude[0]: Ident[0,4] value="html"
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Ident[5,13] value="textPath"
    prelude[3]: Whitespace[13,14] value=" "
    declarations: Declaration[16,25] name="fill" name[16,20] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
html textPath {
  fill: red;
}

```

## prints {"mode":"minify"}: code

```
html textPath{fill:red}
```

## prints {"mode":"copy"}: code

```
html textPath { fill: red; }
```
