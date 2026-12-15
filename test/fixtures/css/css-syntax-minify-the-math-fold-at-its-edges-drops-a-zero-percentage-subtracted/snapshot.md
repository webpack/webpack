## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] function[22,27|22,26] percentage[27,29|27,28]integer whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] comma[37,38] function[38,43|38,42] percentage[43,45|43,44]integer whitespace[45,46] delim[46,47] whitespace[47,48] dimension[48,52|48,50|50,52]integer right-parenthesis[52,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="transform" name[2,11] value[12,54]
      value: Function[12,54] name="translate" name[12,21]
        value[0]: Function[22,37] name="calc" name[22,26]
          value[0]: Percentage[27,29] value=0 integer value[27,28]
          value[1]: Whitespace[29,30] value=" "
          value[2]: Delim[30,31] value="-"
          value[3]: Whitespace[31,32] value=" "
          value[4]: Dimension[32,36] name="px" value=-5 integer name[34,36] value[32,34]
        value[1]: Comma[37,38] value=","
        value[2]: Function[38,53] name="calc" name[38,42]
          value[0]: Percentage[43,45] value=0 integer value[43,44]
          value[1]: Whitespace[45,46] value=" "
          value[2]: Delim[46,47] value="-"
          value[3]: Whitespace[47,48] value=" "
          value[4]: Dimension[48,52] name="px" value=5 integer name[50,52] value[48,50]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(calc(0% - -5px), calc(0% - +5px));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(5px,-5px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(calc(0% - -5px),calc(0% - +5px))}
```
