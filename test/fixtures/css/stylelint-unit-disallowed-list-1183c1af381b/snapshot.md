## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] function[16,21|16,20] dimension[21,25|21,23|23,25]integer whitespace[25,26] delim[26,27] whitespace[27,28] number[28,29]integer right-parenthesis[29,30] right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="margin" name[4,10] value[12,31]
      value: Function[12,31] name="min" name[12,15]
        value: Function[16,30] name="calc" name[16,20]
          value[0]: Dimension[21,25] name="px" value=50 integer name[23,25] value[21,23]
          value[1]: Whitespace[25,26] value=" "
          value[2]: Delim[26,27] value="*"
          value[3]: Whitespace[27,28] value=" "
          value[4]: Number[28,29] value=2 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: min(calc(50px * 2));
}

```

## prints {"mode":"minify"}: code

```
a{margin:100px}
```

## prints {"mode":"copy"}: code

```
a { margin: min(calc(50px * 2)) }
```
