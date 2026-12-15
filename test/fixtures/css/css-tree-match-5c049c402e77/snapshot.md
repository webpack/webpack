## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,12|8,9|9,12]integer comma[12,13] whitespace[13,14] dimension[14,18|14,15|15,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value: Function[4,19] name="min" name[4,7]
        value[0]: Dimension[8,12] name="deg" value=1 integer name[9,12] value[8,9]
        value[1]: Comma[12,13] value=","
        value[2]: Whitespace[13,14] value=" "
        value[3]: Dimension[14,18] name="rad" value=2 integer name[15,18] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  p: min(1deg, 2rad);
}

```

## prints {"mode":"minify"}: code

```
a{p:min(1deg,2rad)}
```

## prints {"mode":"copy"}: code

```
a{p:min(1deg, 2rad)}
```
