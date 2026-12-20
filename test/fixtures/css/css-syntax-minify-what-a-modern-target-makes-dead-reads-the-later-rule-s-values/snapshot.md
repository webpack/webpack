## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,22] semicolon[22,23] ident[23,38] colon[38,39] ident[39,48] whitespace[48,49] ident[49,57] whitespace[57,58] ident[58,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="text-decoration" name[2,17] value[18,22]
      value: Ident[18,22] value="none"
    declarations[1]: Declaration[23,64] name="text-decoration" name[23,38] value[39,64]
      value[0]: Ident[39,48] value="underline"
      value[1]: Whitespace[48,49] value=" "
      value[2]: Ident[49,57] value="overline"
      value[3]: Whitespace[57,58] value=" "
      value[4]: Ident[58,64] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: none;
  text-decoration: underline overline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:none;text-decoration:underline overline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{text-decoration:none;text-decoration:underline overline dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:none;text-decoration:underline overline dotted}
```
