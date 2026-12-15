## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] function[17,21|17,20] dimension[21,25|21,23|23,25]integer right-parenthesis[25,26] right-parenthesis[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="margin" name[4,10] value[12,27]
      value: Function[12,27] name="calc" name[12,16]
        value: Function[17,26] name="max" name[17,20]
          value: Dimension[21,25] name="px" value=50 integer name[23,25] value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(max(50px));
}

```

## prints {"mode":"minify"}: code

```
a{margin:50px}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(max(50px)) }
```
