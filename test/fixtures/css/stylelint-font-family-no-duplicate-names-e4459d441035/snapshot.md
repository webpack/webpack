## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,17] colon[17,18] whitespace[18,19] string[19,33|20,32] comma[33,34] whitespace[34,35] string[35,49|36,48] comma[49,50] whitespace[50,51] ident[51,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[4,61]
    prelude[0]: Ident[0,3] value="pre"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,60] name="font-family" name[6,17] value[19,60]
      value[0]: String[19,33] value="Roberto Mono" value[20,32]
      value[1]: Comma[33,34] value=","
      value[2]: Whitespace[34,35] value=" "
      value[3]: String[35,49] value="Roberto Mono" value[36,48]
      value[4]: Comma[49,50] value=","
      value[5]: Whitespace[50,51] value=" "
      value[6]: Ident[51,60] value="monospace"
```

## prints {"mode":"beautify"}: code

```
pre {
  font-family: "Roberto Mono", "Roberto Mono", monospace;
}

```

## prints {"mode":"minify"}: code

```
pre{font-family:Roberto Mono,Roberto Mono,monospace}
```

## prints {"mode":"copy"}: code

```
pre { font-family: "Roberto Mono", "Roberto Mono", monospace}
```
