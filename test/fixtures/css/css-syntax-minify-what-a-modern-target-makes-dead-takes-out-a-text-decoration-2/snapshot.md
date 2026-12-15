## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] ident[28,34] semicolon[34,35] ident[35,58] colon[58,59] ident[59,68] whitespace[68,69] ident[69,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[1,76]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,34] name="text-decoration" name[2,17] value[18,34]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,34] value="dotted"
    declarations[1]: Declaration[35,75] name="-webkit-text-decoration" name[35,58] value[59,75]
      value[0]: Ident[59,68] value="underline"
      value[1]: Whitespace[68,69] value=" "
      value[2]: Ident[69,75] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline dotted;
  -webkit-text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline dotted;-webkit-text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline;text-decoration-style:dotted;-webkit-text-decoration:underline dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline dotted;-webkit-text-decoration:underline dotted}
```
