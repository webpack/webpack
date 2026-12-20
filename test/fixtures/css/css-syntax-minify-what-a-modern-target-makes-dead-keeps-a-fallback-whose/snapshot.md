## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] semicolon[27,28] ident[28,43] colon[43,44] ident[44,53] whitespace[53,54] ident[54,60] whitespace[60,61] dimension[61,64|61,62|62,64]integer right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="text-decoration" name[2,17] value[18,27]
      value: Ident[18,27] value="underline"
    declarations[1]: Declaration[28,64] name="text-decoration" name[28,43] value[44,64]
      value[0]: Ident[44,53] value="underline"
      value[1]: Whitespace[53,54] value=" "
      value[2]: Ident[54,60] value="dotted"
      value[3]: Whitespace[60,61] value=" "
      value[4]: Dimension[61,64] name="px" value=2 integer name[62,64] value[61,62]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline;
  text-decoration: underline dotted 2px;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline;text-decoration:underline dotted 2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]},"transforms":{"lowerUnsupported":false}}: code

```
a{text-decoration:underline;text-decoration:underline dotted 2px}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline;text-decoration:underline dotted 2px}
```
