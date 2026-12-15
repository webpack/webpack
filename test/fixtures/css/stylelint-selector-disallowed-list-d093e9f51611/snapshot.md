## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,22] ident[22,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="keyframes" name[1,10] block[19,31]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="fade-in"
    prelude[2]: Whitespace[18,19] value=" "
    rules: QualifiedRule[22,29] block[27,29]
      prelude[0]: Ident[22,26] value="from"
      prelude[1]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes fade-in {
  from {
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
	from {}
}
```
