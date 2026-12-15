## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,17] colon[17,18] whitespace[18,19] ident[19,28] comma[28,29] whitespace[29,30] string[30,44|31,43] comma[44,45] whitespace[45,46] ident[46,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[4,56]
    prelude[0]: Ident[0,3] value="pre"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,55] name="font-family" name[6,17] value[19,55]
      value[0]: Ident[19,28] value="monospace"
      value[1]: Comma[28,29] value=","
      value[2]: Whitespace[29,30] value=" "
      value[3]: String[30,44] value="Roberto Mono" value[31,43]
      value[4]: Comma[44,45] value=","
      value[5]: Whitespace[45,46] value=" "
      value[6]: Ident[46,55] value="monospace"
```

## prints {"mode":"beautify"}: code

```
pre {
  font-family: monospace, "Roberto Mono", monospace;
}

```

## prints {"mode":"minify"}: code

```
pre{font-family:monospace,Roberto Mono,monospace}
```

## prints {"mode":"copy"}: code

```
pre { font-family: monospace, "Roberto Mono", monospace}
```
