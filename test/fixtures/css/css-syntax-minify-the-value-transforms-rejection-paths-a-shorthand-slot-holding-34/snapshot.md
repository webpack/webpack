## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,20|17,19|19,20]number comma[20,21] ident[21,28] whitespace[28,29] dimension[29,31|29,30|30,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="transition" name[2,12] value[13,31]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="s" value=0.5 name[19,20] value[17,19]
      value[3]: Comma[20,21] value=","
      value[4]: Ident[21,28] value="opacity"
      value[5]: Whitespace[28,29] value=" "
      value[6]: Dimension[29,31] name="s" value=1 integer name[30,31] value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    all 0.5s,
    opacity 1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:.5s,opacity 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:all .5s,opacity 1s}
```
