## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,8] delim[8,9] string[9,17|10,16] right-square-bracket[17,18] comma[18,19] whitespace[19,20] comment[20,33|22,31|20,22]/* whitespace[33,34] ident[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[36,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,18] value="["
      value[0]: Ident[2,8] value="target"
      value[1]: Delim[8,9] value="="
      value[2]: String[9,17] value="_blank" value[10,16]
    prelude[2]: Comma[18,19] value=","
    prelude[3]: Whitespace[19,20] value=" "
    prelude[4]: Whitespace[33,34] value=" "
    prelude[5]: Ident[34,35] value="a"
    prelude[6]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
a[target="_blank"], /* comment */
a {
}

```

## prints {"mode":"copy"}: code

```
a[target="_blank"], /* comment */ a { }
```
