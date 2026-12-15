## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] number[13,14]integer comma[14,15] number[15,17]number right-parenthesis[17,18] delim[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="x" name[2,3] value[4,25]
      value: Function[4,25] name="calc" name[4,8]
        value[0]: Function[9,18] name="pow" name[9,12]
          value[0]: Number[13,14] value=2 integer value[13,14]
          value[1]: Comma[14,15] value=","
          value[2]: Number[15,17] value=0.5 value[15,17]
        value[1]: Delim[18,19] value="*"
        value[2]: Dimension[19,24] name="px" value=100 integer name[22,24] value[19,22]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(pow(2, 0.5) * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:141.42135624px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(pow(2,.5)*100px)}
```
