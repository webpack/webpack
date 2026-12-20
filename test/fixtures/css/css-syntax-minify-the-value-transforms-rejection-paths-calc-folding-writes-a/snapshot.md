## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] function[18,23|18,22] number[23,24]integer delim[24,25] number[25,26]integer right-parenthesis[26,27] comma[27,28] function[28,33|28,32] number[33,34]integer delim[34,35] number[35,36]integer right-parenthesis[36,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="transform" name[2,11] value[12,38]
      value: Function[12,38] name="scale" name[12,17]
        value[0]: Function[18,27] name="calc" name[18,22]
          value[0]: Number[23,24] value=1 integer value[23,24]
          value[1]: Delim[24,25] value="/"
          value[2]: Number[25,26] value=3 integer value[25,26]
        value[1]: Comma[27,28] value=","
        value[2]: Function[28,37] name="calc" name[28,32]
          value[0]: Number[33,34] value=1 integer value[33,34]
          value[1]: Delim[34,35] value="/"
          value[2]: Number[35,36] value=2 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(calc(1/3), calc(1/2));
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(calc(1/3),.5)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(calc(1/3),calc(1/2))}
```
