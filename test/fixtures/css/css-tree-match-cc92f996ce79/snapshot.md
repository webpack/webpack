## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer left-parenthesis[12,13] right-square-bracket[13,14] right-parenthesis[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="p" name[2,3] value[4,23]
      value[0]: Function[4,16] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: SimpleBlock[12,15] value="("
          value: RightSquareBracket[13,14] value="]"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,23] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1px (])) normal;
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(1px (]))normal}
```

## prints {"mode":"copy"}: code

```
a{p:calc(1px(])) normal}
```
