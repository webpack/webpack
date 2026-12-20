## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[12,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,11] value="selection"
    prelude[3]: Whitespace[11,12] value=" "
    declarations: Declaration[14,25] name="color" name[14,19] value[21,25]
      value: Ident[21,25] value="pink"
```

## prints {"mode":"beautify"}: code

```
::selection {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
::selection{color:pink}
```

## prints {"mode":"copy"}: code

```
::selection { color: pink; }
```
