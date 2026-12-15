## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,13|7,12] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[15,18]
    prelude[0]: SimpleBlock[0,14] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,13] value="te\"st" value[7,12]
    prelude[1]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
[href='te"st'] {
}

```

## prints {"mode":"copy"}: code

```
[href='te"st'] { }
```
