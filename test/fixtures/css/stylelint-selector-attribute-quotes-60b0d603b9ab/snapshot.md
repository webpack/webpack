## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,14] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: SimpleBlock[0,15] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,14] value="\"test\""
    prelude[1]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
[href=\"test\"] {
}

```

## prints {"mode":"copy"}: code

```
[href=\"test\"] { }
```
