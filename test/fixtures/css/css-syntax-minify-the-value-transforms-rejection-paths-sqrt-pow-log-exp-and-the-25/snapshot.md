## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] number[13,17]integer right-parenthesis[17,18] delim[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="x" name[2,3] value[4,23]
      value: Function[4,23] name="calc" name[4,8]
        value[0]: Function[9,18] name="exp" name[9,12]
          value: Number[13,17] value=1000 integer value[13,17]
        value[1]: Delim[18,19] value="*"
        value[2]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(exp(1000) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(exp(1000)*1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(exp(1000)*1px)}
```
