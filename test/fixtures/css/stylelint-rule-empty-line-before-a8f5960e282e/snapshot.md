## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules[0]: AtRule[0,9] name="media" name[1,6] block[7,9]
    prelude: Whitespace[6,7] value=" "
  rules[1]: QualifiedRule[10,13] block[11,13]
    prelude: Ident[10,11] value="a"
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
