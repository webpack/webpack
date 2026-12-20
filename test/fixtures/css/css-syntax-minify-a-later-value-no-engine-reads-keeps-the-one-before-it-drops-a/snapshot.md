## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] ident[28,32] semicolon[32,33] ident[33,48] colon[48,49] ident[49,58] whitespace[58,59] ident[59,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="text-decoration" name[2,17] value[18,32]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,32] value="blue"
    declarations[1]: Declaration[33,62] name="text-decoration" name[33,48] value[49,62]
      value[0]: Ident[49,58] value="underline"
      value[1]: Whitespace[58,59] value=" "
      value[2]: Ident[59,62] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline blue;
  text-decoration: underline red;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline blue;text-decoration:underline red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{text-decoration:underline red}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline blue;text-decoration:underline red}
```
