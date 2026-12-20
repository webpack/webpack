## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,12] dimension[12,16|12,14|14,16]number right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,17] block[7,17]
    prelude: Ident[6,7] value="a"
  rules[2]: QualifiedRule[17,23] block[18,23]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,22] name="b" name[19,20] value[21,22]
      value: Ident[21,22] value="c"
```

## parses: errors

```
warning[16,17]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
  widt.5px;
}
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{widt.5px}a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{widt.5px}a{b:c}
```
