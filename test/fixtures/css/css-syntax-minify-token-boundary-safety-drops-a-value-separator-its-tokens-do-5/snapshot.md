## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] ident[13,18] whitespace[18,19] hash[19,23|20,23]# right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="border" name[2,8] value[9,23]
      value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,18] value="solid"
      value[3]: Whitespace[18,19] value=" "
      value[4]: Hash[19,23] value="fff" id name[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1px solid #fff;
}

```

## prints {"mode":"minify"}: code

```
a{border:1px solid#fff}
```

## prints {"mode":"copy"}: code

```
a{border:1px solid #fff}
```
