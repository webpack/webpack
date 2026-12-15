## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,14] comment[14,27|16,25|14,16]/* whitespace[27,29] ident[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[7,34]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[9,13] block[11,13]
      prelude[0]: Ident[9,10] value="a"
      prelude[1]: Whitespace[10,11] value=" "
    rules[1]: QualifiedRule[29,33] block[31,33]
      prelude[0]: Ident[29,30] value="b"
      prelude[1]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
  a {
  }
  /* comment */

  b {
  }
}

```

## prints {"mode":"copy"}: code

```
@media {
a {}
/* comment */

b {}}
```
