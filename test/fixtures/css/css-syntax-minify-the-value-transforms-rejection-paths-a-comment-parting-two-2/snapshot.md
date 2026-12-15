## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer comment[20,25|22,23|20,22]/* dimension[25,28|25,26|26,28]integer whitespace[28,29] number[29,30]integer whitespace[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="box-shadow" name[2,12] value[13,34]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      value[3]: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
      value[4]: Whitespace[28,29] value=" "
      value[5]: Number[29,30] value=0 integer value[29,30]
      value[6]: Whitespace[30,31] value=" "
      value[7]: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 1px 1px/*c*/2px 0 red;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:1px 1px 2px red}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:1px 1px/*c*/2px 0 red}
```
