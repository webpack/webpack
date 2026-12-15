## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,15|8,14] right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,16] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,15] value="te\"s\"t" value[8,14]
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a[href='te"s"t'] {
}

```

## prints {"mode":"copy"}: code

```
a[href='te"s"t'] { }
```
