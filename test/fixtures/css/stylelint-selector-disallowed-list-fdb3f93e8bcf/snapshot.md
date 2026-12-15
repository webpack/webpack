## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,22] ident[22,26] comma[26,27] whitespace[27,28] ident[28,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="keyframes" name[1,10] block[19,35]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="fade-in"
    prelude[2]: Whitespace[18,19] value=" "
    rules: QualifiedRule[22,33] block[31,33]
      prelude[0]: Ident[22,26] value="from"
      prelude[1]: Comma[26,27] value=","
      prelude[2]: Whitespace[27,28] value=" "
      prelude[3]: Ident[28,30] value="to"
      prelude[4]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes fade-in {
  from,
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
	from, to {}
}
```
