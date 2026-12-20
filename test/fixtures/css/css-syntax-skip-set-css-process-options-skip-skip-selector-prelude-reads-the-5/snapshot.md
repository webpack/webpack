## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] ident[13,14] whitespace[14,15] delim[15,16] ident[16,17] whitespace[17,18] delim[18,19] ident[19,20] semicolon[20,21] ident[21,26] colon[26,27] dimension[27,30|27,28|28,30]integer right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[21,30] name="width" name[21,26] value[27,30]
      value: Dimension[27,30] name="px" value=1 integer name[28,30] value[27,28]
```

## parses: errors

```
warning[20,21]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  .b .c .d;
  width: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;.b .c .d;width:1px}
```

## prints {"mode":"copy"}: code

```
a{color:red;.b .c .d;width:1px}
```
