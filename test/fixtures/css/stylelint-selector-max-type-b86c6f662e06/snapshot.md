## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] percentage[18,20|18,19]integer whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="keyframes" name[1,10] block[16,25]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="spin"
    prelude[2]: Whitespace[15,16] value=" "
    rules: QualifiedRule[18,23] block[21,23]
      prelude[0]: Percentage[18,20] value=0 integer value[18,19]
      prelude[1]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes spin {
  0% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes spin{}
```

## prints {"mode":"copy"}: code

```
@keyframes spin { 0% {} }
```
