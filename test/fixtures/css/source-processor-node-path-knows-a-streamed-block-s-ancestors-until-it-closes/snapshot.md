## tokenizes: tokens

```
length 622313, sha256 8d92867a91ffd8ba
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,
…
t[74087,74088] ident[74088,74089] left-curly-bracket[74089,74090] ident[74090,74091] colon[74091,74092] dimension[74092,74095|74092,74093|74093,74095]integer right-curly-bracket[74095,74096] end=74096
```

## parses: tree

```
length 1252869, sha256 c07cc328cb0433fa
Stylesheet[0,74096]
  rules[0]: AtRule[0,74088] name="media" name[1,6] block[13,74088]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[
…
9] value="x"
    declarations: Declaration[74090,74095] name="y" name[74090,74091] value[74092,74095]
      value: Dimension[74092,74095] name="px" value=0 integer name[74093,74095] value[74092,74093]
```

## prints {"mode":"beautify"}: code

```
length 110105, sha256 6201585d1b3ad5d9
@media screen {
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
    c
…
797>d1797:hover {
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
}x {
  y: 0px;
}
```

## prints {"mode":"minify"}: code

```
length 74094, sha256 fd3ed4ddfdca7005
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
or:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}x{y:0}
```

## prints {"mode":"copy"}: code

```
length 74096, sha256 84fecf043a5e2635
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}x{y:0px}
```
