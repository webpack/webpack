## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] delim[17,18] ident[18,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="keyframes" name[1,10] block[15,27]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,25] block[23,25]
      prelude[0]: Delim[17,18] value="."
      prelude[1]: Ident[18,22] value="from"
      prelude[2]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  .from {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { .from {} }
```
