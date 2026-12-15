## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] ident[23,32] semicolon[32,33] ident[33,48] colon[48,49] ident[49,58] whitespace[58,59] ident[59,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[1,66]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="text-decoration-line" name[2,22] value[23,32]
      value: Ident[23,32] value="underline"
    declarations[1]: Declaration[33,65] name="text-decoration" name[33,48] value[49,65]
      value[0]: Ident[49,58] value="underline"
      value[1]: Whitespace[58,59] value=" "
      value[2]: Ident[59,65] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration-line: underline;
  text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration-line:underline;text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration-line:underline;text-decoration:underline;text-decoration-style:dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration-line:underline;text-decoration:underline dotted}
```
