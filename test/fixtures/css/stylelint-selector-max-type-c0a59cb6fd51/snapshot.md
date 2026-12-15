## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] ident[24,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="keyframes" name[1,10] block[16,33]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="spin"
    prelude[2]: Whitespace[15,16] value=" "
    rules[0]: QualifiedRule[18,23] block[21,23]
      prelude[0]: Ident[18,20] value="to"
      prelude[1]: Whitespace[20,21] value=" "
    rules[1]: QualifiedRule[24,31] block[29,31]
      prelude[0]: Ident[24,28] value="from"
      prelude[1]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes spin {
  to {
  }
  from {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes spin{}
```

## prints {"mode":"copy"}: code

```
@keyframes spin { to {} from {} }
```
