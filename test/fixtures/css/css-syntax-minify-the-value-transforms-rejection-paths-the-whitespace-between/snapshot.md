## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] function[17,22|17,21] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] whitespace[26,27] function[27,36|27,35] number[36,37]integer right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="-webkit-filter" name[2,16] value[17,38]
      value[0]: Function[17,26] name="blur" name[17,21]
        value: Dimension[22,25] name="px" value=2 integer name[23,25] value[22,23]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Function[27,38] name="saturate" name[27,35]
        value: Number[36,37] value=2 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-filter: blur(2px) saturate(2);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-filter:blur(2px)saturate(2)}
```

## prints {"mode":"copy"}: code

```
a{-webkit-filter:blur(2px) saturate(2)}
```
