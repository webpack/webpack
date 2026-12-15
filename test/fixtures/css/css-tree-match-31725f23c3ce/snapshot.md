## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer right-square-bracket[12,13] whitespace[13,14] ident[14,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: RightSquareBracket[12,13] value="]"
        value[2]: Whitespace[13,14] value=" "
        value[3]: Ident[14,20] value="normal"
        value[4]: RightCurlyBracket[20,21] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1px] normal});
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(1px] normal})}
```

## prints {"mode":"copy"}: code

```
a{p:calc(1px] normal}
```
