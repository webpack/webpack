## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,15] at-keyword[15,21|16,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="supports" name[1,9] block[10,26]
    prelude: Whitespace[9,10] value=" "
    rules: AtRule[15,24] name="media" name[16,21] block[22,24]
      prelude: Whitespace[21,22] value=" "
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
