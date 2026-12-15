## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] whitespace[7,8] ident[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,11] block[9,11]
    prelude[0]: Ident[6,7] value="b"
    prelude[1]: Whitespace[7,8] value=" "
    prelude[2]: Ident[8,9] value="c"
  rules[2]: QualifiedRule[11,18] block[12,18]
    prelude: Ident[11,12] value="a"
```

## parses: errors

```
warning[17,18]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
b c {
}
a {
  b\:c;
}

```

## prints {"mode":"minify"}: code

```
a{b:c;b\:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}b c{}a{b\:c}
```
