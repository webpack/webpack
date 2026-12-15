## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="word-wrap" name[4,13] value[15,25]
      value: Ident[15,25] value="break-word"
```

## prints {"mode":"beautify"}: code

```
a {
  word-wrap: break-word;
}

```

## prints {"mode":"minify"}: code

```
a{word-wrap:break-word}
```

## prints {"mode":"copy"}: code

```
a { word-wrap: break-word; }
```
