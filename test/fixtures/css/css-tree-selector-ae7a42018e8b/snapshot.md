## tokenizes: tokens

```
left-square-bracket[0,1] comment[1,6|3,4|1,3]/* ident[6,7] comment[7,12|9,10|7,9]/* delim[12,13] comment[13,18|15,16|13,15]/* string[18,21|19,20] comment[21,26|23,24|21,23]/* ident[26,27] comment[27,32|29,30|27,29]/* right-square-bracket[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[33,44]
    prelude: SimpleBlock[0,33] value="["
      value[0]: Ident[6,7] value="a"
      value[1]: Delim[12,13] value="="
      value[2]: String[18,21] value="b" value[19,20]
      value[3]: Ident[26,27] value="i"
    declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
[/*1*/a/*2*/=/*3*/"b"/*4*/i/*5*/] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a=b i]{color:red}
```

## prints {"mode":"copy"}: code

```
[/*1*/a/*2*/=/*3*/'b'/*4*/i/*5*/]{color:red}
```
