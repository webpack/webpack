## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] delim[7,8] ident[8,12] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[14,17]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,6] value="class"
      value[1]: Delim[6,7] value="*"
      value[2]: Delim[7,8] value="="
      value[3]: Ident[8,12] value="test"
    prelude[1]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
[class*="test"] {
}

```

## prints {"mode":"copy"}: code

```
[class*=test] { }
```
