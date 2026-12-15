## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] number[13,18]number comma[18,19] number[19,20]integer right-parenthesis[20,21] delim[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="x" name[2,3] value[4,26]
      value: Function[4,26] name="calc" name[4,8]
        value[0]: Function[9,21] name="pow" name[9,12]
          value[0]: Number[13,18] value=1e+308 value[13,18]
          value[1]: Comma[18,19] value=","
          value[2]: Number[19,20] value=2 integer value[19,20]
        value[1]: Delim[21,22] value="*"
        value[2]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(pow(1e308, 2) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(pow(1e308,2)*1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(pow(1e308,2)*1px)}
```
