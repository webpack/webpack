## tokenizes: tokens

```
left-square-bracket[0,1] comment[1,9|3,7|1,3]/* ident[9,10] comment[10,18|12,16|10,12]/* delim[18,19] comment[19,27|21,25|19,21]/* string[27,30|28,29] comment[30,38|32,36|30,32]/* right-square-bracket[38,39] left-curly-bracket[39,40] ident[40,45] colon[45,46] ident[46,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[39,50]
    prelude: SimpleBlock[0,39] value="["
      value[0]: Ident[9,10] value="a"
      value[1]: Delim[18,19] value="="
      value[2]: String[27,30] value="b" value[28,29]
    declarations: Declaration[40,49] name="color" name[40,45] value[46,49]
      value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
[/*test*/a/*test*/=/*test*/"b"/*test*/] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a=b]{color:red}
```

## prints {"mode":"copy"}: code

```
[/*test*/a/*test*/=/*test*/'b'/*test*/]{color:red}
```
