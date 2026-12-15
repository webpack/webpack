## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer comment[12,16|14,14|12,14]/* number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="margin" name[2,8] value[9,17]
      value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
      value[1]: Number[16,17] value=2 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px/**/2;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 2}
```

## prints {"mode":"copy"}: code

```
a{margin:1px/**/2}
```
