## tokenizes: tokens

```
left-square-bracket[0,1] comment[1,9|3,7|1,3]/* ident[9,10] comment[10,18|12,16|10,12]/* delim[18,19] comment[19,27|21,25|19,21]/* string[27,30|28,29] comment[30,38|32,36|30,32]/* ident[38,39] comment[39,47|41,45|39,41]/* right-square-bracket[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[48,59]
    prelude: SimpleBlock[0,48] value="["
      value[0]: Ident[9,10] value="a"
      value[1]: Delim[18,19] value="="
      value[2]: String[27,30] value="b" value[28,29]
      value[3]: Ident[38,39] value="i"
    declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
      value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
[/*test*/a/*test*/=/*test*/"b"/*test*/i/*test*/] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a=b i]{color:red}
```

## prints {"mode":"copy"}: code

```
[/*test*/a/*test*/=/*test*/'b'/*test*/i/*test*/]{color:red}
```
