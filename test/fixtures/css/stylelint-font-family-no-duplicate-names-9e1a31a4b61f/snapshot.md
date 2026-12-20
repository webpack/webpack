## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,17] colon[17,18] whitespace[18,19] ident[19,28] comma[28,29] whitespace[29,30] ident[30,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[4,41]
    prelude[0]: Ident[0,3] value="pre"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,40] name="font-family" name[6,17] value[19,39]
      value[0]: Ident[19,28] value="monospace"
      value[1]: Comma[28,29] value=","
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,39] value="monospace"
```

## prints {"mode":"beautify"}: code

```
pre {
  font-family: monospace, monospace;
}

```

## prints {"mode":"minify"}: code

```
pre{font-family:monospace,monospace}
```

## prints {"mode":"copy"}: code

```
pre { font-family: monospace, monospace }
```
