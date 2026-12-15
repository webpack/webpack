## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] delim[16,17] ident[17,26] right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] function[41,45|41,44] ident[45,48] right-parenthesis[48,49] delim[49,50] ident[50,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="width" important name[2,7] value[8,16]
      value: Function[8,16] name="var" name[8,11]
        value: Ident[12,15] value="--a"
  rules[1]: QualifiedRule[27,33] block[28,33]
    prelude: Ident[27,28] value="b"
    declarations: Declaration[29,32] name="x" name[29,30] value[31,32]
      value: Number[31,32] value=1 integer value[31,32]
  rules[2]: QualifiedRule[33,60] block[34,60]
    prelude: Ident[33,34] value="a"
    declarations: Declaration[35,59] name="width" important name[35,40] value[41,49]
      value: Function[41,49] name="var" name[41,44]
        value: Ident[45,48] value="--b"
```

## prints {"mode":"beautify"}: code

```
a {
  width: var(--a) !important;
}
b {
  x: 1;
}
a {
  width: var(--b) !important;
}

```

## prints {"mode":"minify"}: code

```
a{width:var(--a)!important}b{x:1}a{width:var(--b)!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
b{x:1}a{width:var(--b)!important}
```

## prints {"mode":"copy"}: code

```
a{width:var(--a)!important}b{x:1}a{width:var(--b)!important}
```
