## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer semicolon[11,12] delim[12,13] colon[13,14] function[14,16|14,15] ident[16,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,24] right-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,26] block[7,26]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[8,11] name="x" name[8,9] value[10,11]
      value: Number[10,11] value=2 integer value[10,11]
```

## parses: errors

```
error[26,26]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
a {
  x: 2;
  &:h(over{y:z}});
}

```

## prints {"mode":"minify"}: code

```
a{x:2;&:h(over{y:z}})}
```

## prints {"mode":"copy"}: code

```
a{x:1}a{x:2;&:h(over{y:z}}
```
