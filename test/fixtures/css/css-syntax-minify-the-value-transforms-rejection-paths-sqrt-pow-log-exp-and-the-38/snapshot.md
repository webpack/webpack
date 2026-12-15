## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer delim[12,13] function[13,17|13,16] number[17,18]integer comma[18,19] number[19,20]integer right-parenthesis[20,21] right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: Delim[12,13] value="*"
        value[2]: Function[13,21] name="pow" name[13,16]
          value[0]: Number[17,18] value=2 integer value[17,18]
          value[1]: Comma[18,19] value=","
          value[2]: Number[19,20] value=3 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1px * pow(2, 3));
}

```

## prints {"mode":"minify"}: code

```
a{x:8px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1px*pow(2,3))}
```
