## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,20|13,18|18,20]number whitespace[20,21] delim[21,22] whitespace[22,23] dimension[23,30|23,28|28,30]number delim[30,31] number[31,35]number right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="width" name[2,7] value[8,36]
      value: Function[8,36] name="calc" name[8,12]
        value[0]: Dimension[13,20] name="px" value=1e+300 name[18,20] value[13,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="-"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Dimension[23,30] name="px" value=1e+300 name[28,30] value[23,28]
        value[5]: Delim[30,31] value="*"
        value[6]: Number[31,35] value=10000000000 value[31,35]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1e300px - 1e300px * 1e10);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1e300px - 1e300px*1e10)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1e300px - 1e300px*1e10)}
```
