## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] at-keyword[5,11|6,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[5,14] name="media" name[6,11] block[12,14]
    prelude: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
@media {
}

```

## prints {"mode":"copy"}: code

```
a {} @media {}
```
