## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] ident[13,18] whitespace[18,19] ident[19,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="border" name[2,8] value[9,24]
      value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,18] value="solid"
      value[3]: Whitespace[18,19] value=" "
      value[4]: Ident[19,24] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1px solid white;
}

```

## prints {"mode":"minify"}: code

```
a{border:1px solid#fff}
```

## prints {"mode":"copy"}: code

```
a{border:1px solid white}
```
