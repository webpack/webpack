## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,26] semicolon[26,27] ident[27,42] colon[42,43] ident[43,52] whitespace[52,53] ident[53,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="text-decoration" name[2,17] value[18,26]
      value: Ident[18,26] value="overline"
    declarations[1]: Declaration[27,59] name="text-decoration" name[27,42] value[43,59]
      value[0]: Ident[43,52] value="underline"
      value[1]: Whitespace[52,53] value=" "
      value[2]: Ident[53,59] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: overline;
  text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:overline;text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{text-decoration:overline;text-decoration:underline;text-decoration-style:dotted}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline;text-decoration-style:dotted}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]},"transforms":{"lowerUnsupported":false}}: code

```
a{text-decoration:overline;text-decoration:underline dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:overline;text-decoration:underline dotted}
```
