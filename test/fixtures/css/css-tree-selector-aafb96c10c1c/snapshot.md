## tokenizes: tokens

```
left-square-bracket[0,1] comment[1,9|3,7|1,3]/* ident[9,10] comment[10,18|12,16|10,12]/* delim[18,19] comment[19,27|21,25|19,21]/* ident[27,28] comment[28,36|30,34|28,30]/* right-square-bracket[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[37,48]
    prelude: SimpleBlock[0,37] value="["
      value[0]: Ident[9,10] value="a"
      value[1]: Delim[18,19] value="="
      value[2]: Ident[27,28] value="b"
    declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
      value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
[/*test*/a/*test*/=/*test*/b/*test*/] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a=b]{color:red}
```

## prints {"mode":"copy"}: code

```
[/*test*/a/*test*/=/*test*/b/*test*/]{color:red}
```
