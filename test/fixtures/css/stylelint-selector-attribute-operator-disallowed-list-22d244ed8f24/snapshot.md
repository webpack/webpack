## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] delim[7,8] string[8,13|9,12] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[15,18]
    prelude[0]: SimpleBlock[0,14] value="["
      value[0]: Ident[1,6] value="title"
      value[1]: Delim[6,7] value="*"
      value[2]: Delim[7,8] value="="
      value[3]: String[8,13] value="foo" value[9,12]
    prelude[1]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
[title*="foo"] {
}

```

## prints {"mode":"copy"}: code

```
[title*="foo"] { }
```
