## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,26] delim[26,27] ident[27,36] semicolon[36,37] ident[37,52] colon[52,53] ident[53,62] whitespace[62,63] ident[63,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: QualifiedRule[0,70] block[1,70]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,36] name="text-decoration" important name[2,17] value[18,26]
      value: Ident[18,26] value="overline"
    declarations[1]: Declaration[37,69] name="text-decoration" name[37,52] value[53,69]
      value[0]: Ident[53,62] value="underline"
      value[1]: Whitespace[62,63] value=" "
      value[2]: Ident[63,69] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: overline !important;
  text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:overline!important;text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:overline!important;text-decoration:underline;text-decoration-style:dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:overline!important;text-decoration:underline dotted}
```
