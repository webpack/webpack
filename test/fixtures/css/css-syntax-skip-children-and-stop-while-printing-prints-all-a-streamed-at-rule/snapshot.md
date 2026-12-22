## tokenizes: tokens

```
length 644105, sha256 752cc995dac0d895
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,
…
6,81272]# semicolon[81272,81273] ident[81273,81279] colon[81279,81280] dimension[81280,81286|81280,81284|81284,81286]integer right-curly-bracket[81286,81287] right-curly-bracket[81287,81288] end=81288
```

## parses: tree

```
length 1294397, sha256 f57302ceff7a0e48
Stylesheet[0,81288]
  rules: AtRule[0,81288] name="media" name[1,6] block[13,81288]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,
…
    declarations[1]: Declaration[81273,81286] name="margin" name[81273,81279] value[81280,81286]
        value: Dimension[81280,81286] name="px" value=1800 integer name[81284,81286] value[81280,81284]
```

## prints {"mode":"beautify"}: code

```
length 120891, sha256 af000337c954e706
@media screen {
  .c0 > d0:hover {
    color: #ff0000;
    margin: 1px;
  }
  .c1 > d1:hover {
    color: #ff0000;
    margin: 2px;
  }
  .c2 > d2:hover {
    color: #ff0000;
    margin: 3px;
  }
  .c
…
> d1797:hover {
    color: #ff0000;
    margin: 1798px;
  }
  .c1798 > d1798:hover {
    color: #ff0000;
    margin: 1799px;
  }
  .c1799 > d1799:hover {
    color: #ff0000;
    margin: 1800px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 74088, sha256 5e5810c55cb67e8b
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
er{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"mode":"copy"}: code

```
length 81288, sha256 b4389c2d380cb4bb
@media screen{.c0>d0:hover{color:#ff0000;margin:1px}.c1>d1:hover{color:#ff0000;margin:2px}.c2>d2:hover{color:#ff0000;margin:3px}.c3>d3:hover{color:#ff0000;margin:4px}.c4>d4:hover{color:#ff0000;margin:
…
gin:1796px}.c1796>d1796:hover{color:#ff0000;margin:1797px}.c1797>d1797:hover{color:#ff0000;margin:1798px}.c1798>d1798:hover{color:#ff0000;margin:1799px}.c1799>d1799:hover{color:#ff0000;margin:1800px}}
```

## prints {"mode":"minify","visit":{"types":["Ident","Hash","AtRule","Comment"],"fields":["source"],"at":[{"type":"AtRule","do":"skipChildren"}]}}: code

```
length 74088, sha256 5e5810c55cb67e8b
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
er{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"mode":"minify","visit":{"types":["Ident","Hash","AtRule","Comment"],"fields":["source"],"at":[{"type":"AtRule","do":"skipChildren"}]}}: visits

```
AtRule[0,6] source="@media" !skipChildren
/AtRule
```

## prints {"visit":{"types":["Ident","Hash","AtRule","Comment"],"fields":["source"],"at":[{"type":"AtRule","do":"skipChildren"}]}}: visits

```
AtRule[0,6] source="@media" !skipChildren
/AtRule
```
