## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] delim[8,9] ident[9,10] comment[10,17|12,15|10,12]/* right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] comment[22,29|24,27|22,24]/* right-curly-bracket[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,33] colon[33,34] ident[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,18] block[7,18]
    prelude: Ident[6,7] value="a"
  rules[2]: QualifiedRule[18,30] block[19,30]
    prelude: Ident[18,19] value="a"
  rules[3]: QualifiedRule[30,36] block[31,36]
    prelude: Ident[30,31] value="a"
    declarations: Declaration[32,35] name="b" name[32,33] value[34,35]
      value: Ident[34,35] value="c"
```

## parses: errors

```
warning[17,18]:unexpected-right-curly-bracket warning[29,30]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
  !x/* c */;
}
a {
  !x/* c */;
}
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{!x/* c */}a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{!x/* c */}a{!x/* c */}a{b:c}
```
