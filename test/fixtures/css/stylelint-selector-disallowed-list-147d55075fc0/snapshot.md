## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,22] ident[22,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="keyframes" name[1,10] block[19,29]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="fade-in"
    prelude[2]: Whitespace[18,19] value=" "
    rules: QualifiedRule[22,27] block[25,27]
      prelude[0]: Ident[22,24] value="to"
      prelude[1]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes fade-in {
  to {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes fade-in{}
```

## prints {"mode":"copy"}: code

```
@keyframes fade-in {
	to {}
}
```
