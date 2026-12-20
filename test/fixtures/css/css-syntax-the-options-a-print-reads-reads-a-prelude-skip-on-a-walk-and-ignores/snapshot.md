## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,5] colon[5,6] ident[6,7] right-curly-bracket[7,8] at-keyword[8,14|9,14] whitespace[14,15] ident[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,8] block[3,8]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    declarations: Declaration[4,7] name="c" name[4,5] value[6,7]
      value: Ident[6,7] value="d"
  rules[1]: AtRule[8,18] name="media" name[9,14] block[16,18]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,16] value="x"
```

## prints {"mode":"beautify"}: code

```
a b {
  c: d;
}
@media x {
}

```

## prints {"mode":"minify"}: code

```
a b{c:d}
```

## prints {"skip":{"selectorPrelude":true,"atRulePrelude":true},"visit":{"types":["Ident"],"exit":false}}: visits

```
Ident[6,7]
```

## prints {"mode":"copy"}: code

```
a b{c:d}@media x{}
```
