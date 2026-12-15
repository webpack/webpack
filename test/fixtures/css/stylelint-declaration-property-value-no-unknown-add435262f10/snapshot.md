## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="text-spacing-trim" name[4,21] value[23,26]
      value: Ident[23,26] value="bar"
```

## prints {"mode":"beautify"}: code

```
a {
  text-spacing-trim: bar;
}

```

## prints {"mode":"minify"}: code

```
a{text-spacing-trim:bar}
```

## prints {"mode":"copy"}: code

```
a { text-spacing-trim: bar; }
```
