## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] left-square-bracket[9,10] ident[10,15] delim[15,16] delim[16,17] ident[17,20] right-square-bracket[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[5,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,24] block[22,24]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Whitespace[8,9] value=" "
      prelude[2]: SimpleBlock[9,21] value="["
        value[0]: Ident[10,15] value="class"
        value[1]: Delim[15,16] value="*"
        value[2]: Delim[16,17] value="="
        value[3]: Ident[17,20] value="bar"
      prelude[3]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  & [class*="bar"] {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { & [class*=bar] {} }
```
