## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,7] at-keyword[7,13|8,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[7,16] name="media" name[8,13] block[14,16]
    prelude: Whitespace[13,14] value=" "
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
"a {}\n\r\n@media {}"
```
