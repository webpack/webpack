## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer semicolon[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules[0]: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
    declarations[1]: Declaration[6,9] name="c" name[6,7] value[8,9]
      value: Number[8,9] value=2 integer value[8,9]
  rules[1]: QualifiedRule[10,16] block[11,16]
    prelude: Ident[10,11] value="d"
    declarations: Declaration[12,15] name="e" name[12,13] value[14,15]
      value: Number[14,15] value=3 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  b: 1;
  c: 2;
}
d {
  e: 3;
}

```

## prints {"mode":"minify"}: code

```
a{b:1;c:2}d{e:3}
```

## prints {"visit":{"fixture":"walk"}}: visits

```
["visitors","Declaration"]
["Declaration",["name",[],"b"],["stop",[]],["stop",[]]]
```

## prints {"mode":"copy"}: code

```
a{b:1;c:2}d{e:3}
```
