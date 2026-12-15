## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] function[8,13|8,12] number[13,14]integer right-parenthesis[14,15] delim[15,16] dimension[16,19|16,17|17,19]integer comma[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="min" name[4,7]
        value[0]: Function[8,15] name="sqrt" name[8,12]
          value: Number[13,14] value=4 integer value[13,14]
        value[1]: Delim[15,16] value="*"
        value[2]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
        value[3]: Comma[19,20] value=","
        value[4]: Dimension[20,23] name="px" value=3 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: min(sqrt(4) * 1px, 3px);
}

```

## prints {"mode":"minify"}: code

```
a{x:2px}
```

## prints {"mode":"copy"}: code

```
a{x:min(sqrt(4)*1px,3px)}
```
