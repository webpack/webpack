## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,14] at-keyword[14,20|15,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,26] at-keyword[26,32|27,32] left-curly-bracket[32,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="supports" name[1,9] block[10,36]
    prelude: Whitespace[9,10] value=" "
    rules[0]: AtRule[14,23] name="media" name[15,20] block[21,23]
      prelude: Whitespace[20,21] value=" "
    rules[1]: AtRule[26,34] name="media" name[27,32] block[32,34]
```

## prints {"mode":"beautify"}: code

```
@supports {
  @media {
  }
  @media {
  }
}

```

## prints {"mode":"copy"}: code

```
@supports {
  @media {}
  @media{}
}
```
