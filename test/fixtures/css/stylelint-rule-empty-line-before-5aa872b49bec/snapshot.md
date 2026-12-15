## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,10] ident[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,15] ident[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="media" name[1,6] block[7,19]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[10,13] block[11,13]
      prelude: Ident[10,11] value="a"
    rules[1]: QualifiedRule[15,18] block[16,18]
      prelude: Ident[15,16] value="b"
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
