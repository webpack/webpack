## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,28] semicolon[28,29] ident[29,34] colon[34,35] function[35,39|35,38] ident[39,42] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="color" name[2,7] value[8,16]
      value: Function[8,16] name="var" name[8,11]
        value: Ident[12,15] value="--a"
  rules[1]: QualifiedRule[17,23] block[18,23]
    prelude: Ident[17,18] value="b"
    declarations: Declaration[19,22] name="x" name[19,20] value[21,22]
      value: Number[21,22] value=1 integer value[21,22]
  rules[2]: QualifiedRule[23,44] block[24,44]
    prelude: Ident[23,24] value="a"
    declarations: Declaration[29,43] name="color" name[29,34] value[35,43]
      value: Function[35,43] name="var" name[35,38]
        value: Ident[39,42] value="--b"
```

## parses: errors

```
warning[28,29]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--a);
}
b {
  x: 1;
}
a {
  foo;
  color: var(--b);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--a)}b{x:1}a{foo;color:var(--b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{color:var(--a)}b{x:1}a{foo;color:var(--b)}
```

## prints {"mode":"copy"}: code

```
a{color:var(--a)}b{x:1}a{foo;color:var(--b)}
```
