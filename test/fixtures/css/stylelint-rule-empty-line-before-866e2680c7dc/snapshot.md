## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,11] ident[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules[0]: AtRule[0,9] name="media" name[1,6] block[7,9]
    prelude: Whitespace[6,7] value=" "
  rules[1]: QualifiedRule[11,14] block[12,14]
    prelude: Ident[11,12] value="a"
```

## prints {"mode":"beautify"}: code

```
@media {
}

a {
}

```

## prints {"mode":"copy"}: code

```
@media {}

a{}
```
