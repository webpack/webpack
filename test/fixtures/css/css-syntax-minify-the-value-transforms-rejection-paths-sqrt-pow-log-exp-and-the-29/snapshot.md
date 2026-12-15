## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] number[13,14]integer comma[14,15] number[15,16]integer right-parenthesis[16,17] delim[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="calc" name[4,8]
        value[0]: Function[9,17] name="log" name[9,12]
          value[0]: Number[13,14] value=8 integer value[13,14]
          value[1]: Comma[14,15] value=","
          value[2]: Number[15,16] value=1 integer value[15,16]
        value[1]: Delim[17,18] value="*"
        value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(log(8, 1) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(log(8,1)*1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(log(8,1)*1px)}
```
