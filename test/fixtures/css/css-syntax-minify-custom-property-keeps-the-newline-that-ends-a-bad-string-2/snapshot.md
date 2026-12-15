## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] warning[12,13]:newline-in-string bad-string[8,12|9,12] whitespace[12,15] ident[15,16] right-parenthesis[16,17] semicolon[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] whitespace[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] ident[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value: Function[6,17] name="f" name[6,7]
        value[0]: BadString[8,12] value="\"abc" value[9,12]
        value[1]: Whitespace[12,15] value="\n  "
        value[2]: Ident[15,16] value="y"
    declarations[1]: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[29,35] block[30,35]
    prelude: Ident[29,30] value="b"
    declarations: Declaration[31,34] name="c" name[31,32] value[33,34]
      value: Ident[33,34] value="d"
```

## parses: errors

```
warning[12,13]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f("abc
 y);
  color: red;
}
b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
a{--x:f("abc
 y);color:red}b{c:d}
```

## prints {"mode":"copy"}: code

```
a{--x:f("abc
  y);color:red} b{c:d}
```
