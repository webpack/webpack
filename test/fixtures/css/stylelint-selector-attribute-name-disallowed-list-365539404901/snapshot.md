## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,9] delim[9,10] delim[10,11] string[11,16|12,15] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: SimpleBlock[0,17] value="["
      value[0]: Ident[1,9] value="data-foo"
      value[1]: Delim[9,10] value="*"
      value[2]: Delim[10,11] value="="
      value[3]: String[11,16] value="bar" value[12,15]
    prelude[1]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
[data-foo*="bar"] {
}

```

## prints {"mode":"copy"}: code

```
[data-foo*="bar"] { }
```
