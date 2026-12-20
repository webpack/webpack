## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer semicolon[12,13] ident[13,23] colon[23,24] string[24,30|25,29] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="margin" name[2,8] value[9,12]
      value: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
    declarations[1]: Declaration[13,30] name="margin-top" name[13,23] value[24,30]
      value: String[24,30] value="a  b" value[25,29]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px;
  margin-top: "a  b";
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px;margin-top:"a  b"}
```

## prints {"mode":"copy"}: code

```
a{margin:1px;margin-top:"a  b"}
```
