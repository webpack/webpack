## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,26] semicolon[26,27] ident[27,42] colon[42,43] ident[43,48] semicolon[48,49] ident[49,64] colon[64,65] ident[65,74] whitespace[74,75] ident[75,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: QualifiedRule[0,82] block[1,82]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="text-decoration" name[2,17] value[18,26]
      value: Ident[18,26] value="overline"
    declarations[1]: Declaration[27,48] name="text-decoration" name[27,42] value[43,48]
      value: Ident[43,48] value="blink"
    declarations[2]: Declaration[49,81] name="text-decoration" name[49,64] value[65,81]
      value[0]: Ident[65,74] value="underline"
      value[1]: Whitespace[74,75] value=" "
      value[2]: Ident[75,81] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: overline;
  text-decoration: blink;
  text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:overline;text-decoration:blink;text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline;text-decoration-style:dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:overline;text-decoration:blink;text-decoration:underline dotted}
```
