## tokenizes: tokens

```
length 622120, sha256 d66fad8ee4d84281
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] colon[15,16] ident[16,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] 
…
64,74067] semicolon[74067,74068] ident[74068,74074] colon[74074,74075] dimension[74075,74081|74075,74079|74079,74081]integer right-curly-bracket[74081,74082] right-curly-bracket[74082,74083] end=74083
```

## parses: tree

```
length 1252557, sha256 fb7986fbab95f5e0
Stylesheet[0,74083]
  rules: AtRule[0,74083] name="layer" name[1,6] block[8,74083]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,43] bloc
…
    declarations[1]: Declaration[74068,74081] name="margin" name[74068,74074] value[74075,74081]
        value: Dimension[74075,74081] name="px" value=1800 integer name[74079,74081] value[74075,74079]
```

## prints {"mode":"beautify"}: code

```
length 110085, sha256 095f86fc61e3db4d
@layer a {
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
    color:
…
97px;
  }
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
}
```

## prints {"mode":"minify"}: code

```
length 74083, sha256 822e089eb9465fdd
@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:re
…
er{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"mode":"copy"}: code

```
length 74083, sha256 822e089eb9465fdd
@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:re
…
er{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}
```
