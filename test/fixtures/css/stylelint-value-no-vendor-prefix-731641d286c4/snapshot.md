## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="max-width" name[4,13] value[15,26]
      value: Ident[15,26] value="max-content"
```

## prints {"mode":"beautify"}: code

```
a {
  max-width: max-content;
}

```

## prints {"mode":"minify"}: code

```
a{max-width:max-content}
```

## prints {"mode":"copy"}: code

```
a { max-width: max-content; }
```
