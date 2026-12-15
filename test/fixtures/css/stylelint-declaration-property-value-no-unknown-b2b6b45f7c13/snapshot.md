## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,19|15,17|17,19]integer comma[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="width" name[4,9] value[11,25]
      value: Function[11,25] name="rem" name[11,14]
        value[0]: Dimension[15,19] name="px" value=10 integer name[17,19] value[15,17]
        value[1]: Comma[19,20] value=","
        value[2]: Whitespace[20,21] value=" "
        value[3]: Dimension[21,24] name="px" value=3 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  width: rem(10px, 3px);
}

```

## prints {"mode":"minify"}: code

```
a{width:1px}
```

## prints {"mode":"copy"}: code

```
a { width: rem(10px, 3px); }
```
