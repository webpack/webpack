## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] dimension[13,17|13,14|14,17]integer right-parenthesis[17,18] delim[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="x" name[2,3] value[4,25]
      value: Function[4,25] name="calc" name[4,8]
        value[0]: Function[9,18] name="cos" name[9,12]
          value: Dimension[13,17] name="rad" value=1 integer name[14,17] value[13,14]
        value[1]: Delim[18,19] value="*"
        value[2]: Dimension[19,24] name="px" value=100 integer name[22,24] value[19,22]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(cos(1rad) * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:54.0302306px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(cos(1rad)*100px)}
```
