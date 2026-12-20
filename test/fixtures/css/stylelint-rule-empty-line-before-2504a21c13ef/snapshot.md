## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] whitespace[12,13] ident[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="media" name[1,6] block[7,17]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[9,12] block[10,12]
      prelude: Ident[9,10] value="a"
    rules[1]: QualifiedRule[13,16] block[14,16]
      prelude: Ident[13,14] value="b"
```

## prints {"mode":"beautify"}: code

```
@media {
  a {
  }
  b {
  }
}

```

## prints {"mode":"copy"}: code

```
@media {
a{}
b{}}
```
