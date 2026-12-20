## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,15|9,14] dimension[15,18|15,16|16,18]integer comma[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] delim[23,24] number[24,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="x" name[2,3] value[4,28]
      value: Function[4,28] name="calc" name[4,8]
        value[0]: Function[9,23] name="hypot" name[9,14]
          value[0]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
          value[1]: Comma[18,19] value=","
          value[2]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
        value[1]: Delim[23,24] value="*"
        value[2]: Number[24,27] value=100 integer value[24,27]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(hypot(1px, 1px) * 100);
}

```

## prints {"mode":"minify"}: code

```
a{x:141.42135624px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(hypot(1px,1px)*100)}
```
