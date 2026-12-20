## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] whitespace[6,7] delim[7,8] delim[8,9] whitespace[9,10] ident[10,13] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[15,18]
    prelude[0]: SimpleBlock[0,14] value="["
      value[0]: Ident[1,6] value="class"
      value[1]: Whitespace[6,7] value=" "
      value[2]: Delim[7,8] value="^"
      value[3]: Delim[8,9] value="="
      value[4]: Whitespace[9,10] value=" "
      value[5]: Ident[10,13] value="top"
    prelude[1]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
[class^="top"] {
}

```

## prints {"mode":"copy"}: code

```
[class ^= top] { }
```
