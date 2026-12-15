## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] semicolon[27,28] ident[28,43] colon[43,44] ident[44,53] whitespace[53,54] ident[54,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="text-decoration" name[2,17] value[18,27]
      value: Ident[18,27] value="underline"
    declarations[1]: Declaration[28,60] name="text-decoration" name[28,43] value[44,60]
      value[0]: Ident[44,53] value="underline"
      value[1]: Whitespace[53,54] value=" "
      value[2]: Ident[54,60] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline;
  text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline;text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline;text-decoration-style:dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline;text-decoration:underline dotted}
```
