## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,19] colon[19,20] number[20,21]integer semicolon[21,22] ident[22,26] colon[26,27] function[27,31|27,30] ident[31,34] right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="one" name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[8,13] name="two" name[8,11] value[12,13]
      value: Number[12,13] value=2 integer value[12,13]
    declarations[2]: Declaration[14,21] name="three" name[14,19] value[20,21]
      value: Number[20,21] value=3 integer value[20,21]
    declarations[3]: Declaration[22,35] name="last" name[22,26] value[27,35]
      value: Function[27,35] name="var" name[27,30]
        value: Ident[31,34] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  one: 1;
  two: 2;
  three: 3;
  last: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{one:1;two:2;three:3;last:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{one:1;two:2;three:3;last:var(--x)}
```
