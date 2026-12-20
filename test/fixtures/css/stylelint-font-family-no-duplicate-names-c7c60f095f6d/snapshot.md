## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] ident[16,25] comma[25,26] whitespace[26,27] ident[27,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[4,37]
    prelude[0]: Ident[0,3] value="pre"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,36] name="font" name[6,10] value[12,36]
      value[0]: Dimension[12,15] name="em" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,25] value="monospace"
      value[3]: Comma[25,26] value=","
      value[4]: Whitespace[26,27] value=" "
      value[5]: Ident[27,36] value="monospace"
```

## prints {"mode":"beautify"}: code

```
pre {
  font:
    1em monospace,
    monospace;
}

```

## prints {"mode":"minify"}: code

```
pre{font:1em monospace,monospace}
```

## prints {"mode":"copy"}: code

```
pre { font: 1em monospace, monospace}
```
