## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,17|13,15|15,17]integer whitespace[17,18] number[18,19]integer whitespace[19,20] number[20,21]integer whitespace[21,22] number[22,23]integer whitespace[23,24] hash[24,31|25,31]# right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="box-shadow" name[2,12] value[13,31]
      value[0]: Dimension[13,17] name="px" value=-1 integer name[15,17] value[13,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Number[18,19] value=0 integer value[18,19]
      value[3]: Whitespace[19,20] value=" "
      value[4]: Number[20,21] value=0 integer value[20,21]
      value[5]: Whitespace[21,22] value=" "
      value[6]: Number[22,23] value=0 integer value[22,23]
      value[7]: Whitespace[23,24] value=" "
      value[8]: Hash[24,31] value="bababc" id name[25,31]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: -1px 0 0 0 #bababc;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:-1px 0#bababc}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:-1px 0 0 0 #bababc}
```
