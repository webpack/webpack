## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] function[15,19|15,18] dimension[19,23|19,21|21,23]integer comma[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer right-parenthesis[29,30] comma[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="width" name[4,9] value[11,36]
      value: Function[11,36] name="max" name[11,14]
        value[0]: Function[15,30] name="min" name[15,18]
          value[0]: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
          value[1]: Comma[23,24] value=","
          value[2]: Whitespace[24,25] value=" "
          value[3]: Dimension[25,29] name="px" value=20 integer name[27,29] value[25,27]
        value[1]: Comma[30,31] value=","
        value[2]: Whitespace[31,32] value=" "
        value[3]: Dimension[32,35] name="px" value=5 integer name[33,35] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  width: max(min(10px, 20px), 5px);
}

```

## prints {"mode":"minify"}: code

```
a{width:10px}
```

## prints {"mode":"copy"}: code

```
a { width: max(min(10px, 20px), 5px); }
```
