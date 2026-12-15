## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,31] whitespace[31,32] percentage[32,34|32,33]integer whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] ident[38,52] whitespace[52,53] percentage[53,57|53,56]integer whitespace[57,58] left-curly-bracket[58,59] right-curly-bracket[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="keyframes" name[1,10] block[15,62]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[17,37] block[35,37]
      prelude[0]: Ident[17,31] value="entry-crossing"
      prelude[1]: Whitespace[31,32] value=" "
      prelude[2]: Percentage[32,34] value=0 integer value[32,33]
      prelude[3]: Whitespace[34,35] value=" "
    rules[1]: QualifiedRule[38,60] block[58,60]
      prelude[0]: Ident[38,52] value="entry-crossing"
      prelude[1]: Whitespace[52,53] value=" "
      prelude[2]: Percentage[53,57] value=100 integer value[53,56]
      prelude[3]: Whitespace[57,58] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  entry-crossing 0% {
  }
  entry-crossing 100% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { entry-crossing 0% {} entry-crossing 100% {} }
```
