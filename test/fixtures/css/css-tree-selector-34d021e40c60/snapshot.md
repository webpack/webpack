## tokenizes: tokens

```
colon[0,1] function[1,18|1,17] dimension[18,20|18,19|19,20]integer number[20,22]integer right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="Nth-Last-Of-Type" name[1,17]
      value[0]: Dimension[18,20] name="n" value=2 integer name[19,20] value[18,19]
      value[1]: Number[20,22] value=1 integer value[20,22]
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-last-of-type(2n + 1) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-last-of-type(odd){color:red}
```

## prints {"mode":"copy"}: code

```
:Nth-Last-Of-Type(2n+1){color:red}
```
