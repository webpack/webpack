## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] number[13,14]integer comma[14,15] number[15,16]integer right-parenthesis[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="calc" name[4,8]
        value[0]: Function[9,17] name="log" name[9,12]
          value[0]: Number[13,14] value=9 integer value[13,14]
          value[1]: Comma[14,15] value=","
          value[2]: Number[15,16] value=2 integer value[15,16]
        value[1]: Delim[17,18] value="*"
        value[2]: Dimension[18,23] name="px" value=100 integer name[21,23] value[18,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(log(9, 2) * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:316.9925001px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(log(9,2)*100px)}
```
