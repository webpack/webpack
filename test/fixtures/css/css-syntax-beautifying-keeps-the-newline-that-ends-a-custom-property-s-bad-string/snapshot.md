## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] warning[10,11]:newline-in-string bad-string[6,10|7,10] whitespace[10,11] semicolon[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] ident[26,27] right-curly-bracket[27,28] whitespace[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="--x" name[2,5] value[6,10]
      value: BadString[6,10] value="\"abc" value[7,10]
    declarations[1]: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
  rules[1]: QualifiedRule[22,28] block[23,28]
    prelude: Ident[22,23] value="b"
    declarations: Declaration[24,27] name="c" name[24,25] value[26,27]
      value: Ident[26,27] value="d"
```

## parses: errors

```
warning[10,11]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  --x: "abc
;
  color: red;
}
b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
a{--x:"abc
;color:red}b{c:d}
```

## prints {"mode":"copy"}: code

```
a{--x:"abc
;color:red}b{c:d}

```
