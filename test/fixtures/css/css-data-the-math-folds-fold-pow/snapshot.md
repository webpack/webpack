## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] function[13,17|13,16] number[17,18]integer comma[18,19] number[19,20]integer right-parenthesis[20,21] delim[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="width" name[2,7] value[8,26]
      value: Function[8,26] name="calc" name[8,12]
        value[0]: Function[13,21] name="pow" name[13,16]
          value[0]: Number[17,18] value=2 integer value[17,18]
          value[1]: Comma[18,19] value=","
          value[2]: Number[19,20] value=3 integer value[19,20]
        value[1]: Delim[21,22] value="*"
        value[2]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(pow(2, 3) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:8px}
```

## prints {"mode":"copy"}: code

```
a{width:calc(pow(2,3)*1px)}
```
