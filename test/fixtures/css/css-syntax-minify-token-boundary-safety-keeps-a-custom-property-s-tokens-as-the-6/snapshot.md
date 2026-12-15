## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer comment[9,15|11,13|9,11]/* dimension[15,18|15,16|16,18]integer right-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="--x" name[2,5] value[6,18]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Dimension[15,18] name="px" value=2 integer name[16,18] value[15,16]
  rules[1]: QualifiedRule[19,25] block[20,25]
    prelude: Ident[19,20] value="b"
    declarations: Declaration[21,24] name="c" name[21,22] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px/*!c*/2px;
}
b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px/*!c*/2px}b{c:1}
```

## prints {"mode":"copy"}: code

```
a{--x:1px/*!c*/2px}b{c:1}
```
