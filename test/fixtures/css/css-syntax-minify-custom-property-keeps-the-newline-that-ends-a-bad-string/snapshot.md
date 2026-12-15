## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] warning[10,11]:newline-in-string bad-string[6,10|7,10] whitespace[10,11] semicolon[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] whitespace[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] ident[27,28] right-curly-bracket[28,29] end=29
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
  rules[1]: QualifiedRule[23,29] block[24,29]
    prelude: Ident[23,24] value="b"
    declarations: Declaration[25,28] name="c" name[25,26] value[27,28]
      value: Ident[27,28] value="d"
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
;color:red} b{c:d}
```
