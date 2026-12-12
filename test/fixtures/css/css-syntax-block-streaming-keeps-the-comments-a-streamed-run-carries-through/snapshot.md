## tokenizes: tokens

```
length 622225, sha256 59b86bed591a0105
comment[0,11|2,9|0,2]/* at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,23] delim[23,24] ident[24,26] colon[26,27] ident[27,32] left-curly-bracke
…
085] colon[74085,74086] dimension[74086,74092|74086,74090|74090,74092]integer right-curly-bracket[74092,74093] right-curly-bracket[74093,74094] comment[74094,74105|74096,74103|74094,74096]/* end=74105
```

## parses: tree

```
length 1252589, sha256 43a74b307e7b985e
Stylesheet[11,74105]
  rules: AtRule[11,74094] name="media" name[12,17] block[19,74094]
    prelude[0]: Whitespace[17,18] value=" "
    prelude[1]: Ident[18,19] value="a"
    rules[0]: QualifiedRule[2
…
    declarations[1]: Declaration[74079,74092] name="margin" name[74079,74085] value[74086,74092]
        value: Dimension[74086,74092] name="px" value=1800 integer name[74090,74092] value[74086,74090]
```

## prints {"mode":"beautify"}: code

```
length 110107, sha256 d9b562fe98a85f6f
/*! keep */@media a {
  .c0>d0:hover {
    color: red;
    margin: 1px;
  }
  .c1>d1:hover {
    color: red;
    margin: 2px;
  }
  .c2>d2:hover {
    color: red;
    margin: 3px;
  }
  .c3>d3:hover {
…
 .c1797>d1797:hover {
    color: red;
    margin: 1798px;
  }
  .c1798>d1798:hover {
    color: red;
    margin: 1799px;
  }
  .c1799>d1799:hover {
    color: red;
    margin: 1800px;
  }
}/*! tail */
```

## prints {"mode":"minify"}: code

```
length 74105, sha256 e314d2b4d345fc0b
/*! keep */@media a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hov
…
d;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}/*! tail */
```

## prints {"mode":"copy"}: code

```
length 74105, sha256 e314d2b4d345fc0b
/*! keep */@media a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hov
…
d;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}/*! tail */
```
