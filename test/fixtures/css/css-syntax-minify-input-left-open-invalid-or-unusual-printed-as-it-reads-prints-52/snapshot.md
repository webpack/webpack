## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[8,11] name="b" name[8,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
  rules[2]: QualifiedRule[12,18] block[13,18]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,17] name="b" name[14,15] value[16,17]
      value: Ident[16,17] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
  b: 1;
}
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{b:1}a{b:c}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
a{b:1}a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{b:1}a{b:c}
```
