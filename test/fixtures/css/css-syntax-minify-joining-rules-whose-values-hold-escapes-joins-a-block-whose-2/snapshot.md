## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] dimension[14,17|14,15|15,17]integer semicolon[17,18] ident[18,30] colon[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] ident[35,48] colon[48,49] dimension[49,52|49,50|50,52]integer right-curly-bracket[52,53] delim[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,67] colon[67,68] dimension[68,71|68,69|69,71]integer semicolon[71,72] ident[72,73] colon[73,74] warning[76,77]:newline-in-string bad-string[74,76|75,76] whitespace[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: QualifiedRule[0,53] block[2,53]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,17] name="margin-top" name[3,13] value[14,17]
      value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
    declarations[1]: Declaration[18,34] name="margin-right" name[18,30] value[31,34]
      value: Dimension[31,34] name="px" value=2 integer name[32,34] value[31,32]
    declarations[2]: Declaration[35,52] name="margin-bottom" name[35,48] value[49,52]
      value: Dimension[49,52] name="px" value=3 integer name[50,52] value[49,50]
  rules[1]: QualifiedRule[53,78] block[55,78]
    prelude[0]: Delim[53,54] value="."
    prelude[1]: Ident[54,55] value="a"
    declarations[0]: Declaration[56,71] name="margin-left" name[56,67] value[68,71]
      value: Dimension[68,71] name="px" value=4 integer name[69,71] value[68,69]
    declarations[1]: Declaration[72,77] name="z" name[72,73] value[74,76]
      value: BadString[74,76] value="\"x" value[75,76]
```

## parses: errors

```
warning[76,77]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
.a {
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 3px;
}
.a {
  margin-left: 4px;
  z: "x
;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:1px 2px 3px 4px;z:"x
}
```

## prints {"mode":"copy"}: code

```
.a{margin-top:1px;margin-right:2px;margin-bottom:3px}.a{margin-left:4px;z:"x
}
```
