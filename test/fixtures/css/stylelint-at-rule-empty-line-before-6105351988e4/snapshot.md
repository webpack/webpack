## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,14] at-keyword[14,20|15,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="supports" name[1,9] block[10,25]
    prelude: Whitespace[9,10] value=" "
    rules: AtRule[14,23] name="media" name[15,20] block[21,23]
      prelude: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports {
  @media {
  }
}

```

## prints {"mode":"copy"}: code

```
@supports {
  @media {}
}
```
