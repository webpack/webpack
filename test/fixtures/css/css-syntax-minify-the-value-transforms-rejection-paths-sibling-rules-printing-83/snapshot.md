## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] colon[9,10] function[10,16|10,15] ident[16,19] right-parenthesis[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,27] block[20,27]
    prelude[0]: Ident[8,9] value="b"
    prelude[1]: Colon[9,10] value=":"
    prelude[2]: Function[10,20] name="hover" name[10,15]
      value: Ident[16,19] value="odd"
    declarations: Declaration[21,26] name="top" name[21,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
b:hover(odd) {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}b:hover(odd){top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}b:hover(odd){top:0}
```
