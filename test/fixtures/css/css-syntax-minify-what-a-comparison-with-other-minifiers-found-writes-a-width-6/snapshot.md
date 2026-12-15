## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] left-parenthesis[12,13] function[13,17|13,16] ident[17,20] right-parenthesis[20,21] whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] comma[28,29] dimension[29,33|29,31|31,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="width" name[2,7] value[8,34]
      value: Function[8,34] name="min" name[8,11]
        value[0]: SimpleBlock[12,28] value="("
          value[0]: Function[13,21] name="var" name[13,16]
            value: Ident[17,20] value="--a"
          value[1]: Whitespace[21,22] value=" "
          value[2]: Delim[22,23] value="+"
          value[3]: Whitespace[23,24] value=" "
          value[4]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
        value[1]: Comma[28,29] value=","
        value[2]: Dimension[29,33] name="px" value=10 integer name[31,33] value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  width: min((var(--a) + 1px), 10px);
}

```

## prints {"mode":"minify"}: code

```
a{width:min((var(--a) + 1px),10px)}
```

## prints {"mode":"copy"}: code

```
a{width:min((var(--a) + 1px),10px)}
```
