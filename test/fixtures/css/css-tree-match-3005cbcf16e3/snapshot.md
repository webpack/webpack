## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] dimension[10,13|10,11|11,13]integer comma[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value: Function[4,19] name="atan2" name[4,9]
        value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
        value[1]: Comma[13,14] value=","
        value[2]: Whitespace[14,15] value=" "
        value[3]: Dimension[15,18] name="px" value=2 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  p: atan2(1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{p:atan2(1px,2px)}
```

## prints {"mode":"copy"}: code

```
a{p:atan2(1px, 2px)}
```
