## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,19]integer right-parenthesis[19,20] whitespace[20,21] function[21,28|21,27] dimension[28,33|28,30|30,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="transform" name[2,11] value[12,34]
      value[0]: Function[12,20] name="scale" name[12,17]
        value: Number[18,19] value=2 integer value[18,19]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Function[21,34] name="rotate" name[21,27]
        value: Dimension[28,33] name="deg" value=45 integer name[30,33] value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(2) rotate(45deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(2)rotate(45deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(2) rotate(45deg)}
```
