## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,15] comment[15,32|17,30|15,17]/* whitespace[32,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[7,39]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[9,13] block[11,13]
      prelude[0]: Ident[9,10] value="b"
      prelude[1]: Whitespace[10,11] value=" "
    rules[1]: QualifiedRule[33,37] block[35,37]
      prelude[0]: Ident[33,34] value="a"
      prelude[1]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
  b {
  }

  /* comment here*/
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
@media { b {}

/* comment here*/
a {} }
```
