## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,8] at-keyword[8,14|9,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[8,17] name="media" name[9,14] block[15,17]
    prelude: Whitespace[14,15] value=" "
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
"a {}\r\n\r\n@media {}"
```
