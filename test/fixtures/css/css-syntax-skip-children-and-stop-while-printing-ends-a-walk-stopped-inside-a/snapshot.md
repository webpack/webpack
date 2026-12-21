## tokenizes: tokens

```
length 644254, sha256 9a3e6fd796a40bed
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,
…
6,81287] right-curly-bracket[81287,81288] ident[81288,81289] left-curly-bracket[81289,81290] ident[81290,81291] colon[81291,81292] number[81292,81293]integer right-curly-bracket[81293,81294] end=81294
```

## parses: tree

```
length 1294657, sha256 db830f23e92ebb65
Stylesheet[0,81294]
  rules[0]: AtRule[0,81288] name="media" name[1,6] block[13,81288]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[
…
]
    prelude: Ident[81288,81289] value="a"
    declarations: Declaration[81290,81293] name="z" name[81290,81291] value[81292,81293]
      value: Number[81292,81293] value=1 integer value[81292,81293]
```

## prints {"mode":"beautify"}: code

```
length 120905, sha256 68af65f176701925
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
{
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
a {
  z: 1;
}

```

## prints {"mode":"minify"}: code

```
length 74094, sha256 f2de787341a01f5c
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
or:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}a{z:1}
```

## prints {"mode":"copy"}: code

```
length 81294, sha256 766416b59117ad70
@media screen{.c0>d0:hover{color:#ff0000;margin:1px}.c1>d1:hover{color:#ff0000;margin:2px}.c2>d2:hover{color:#ff0000;margin:3px}.c3>d3:hover{color:#ff0000;margin:4px}.c4>d4:hover{color:#ff0000;margin:
…
96px}.c1796>d1796:hover{color:#ff0000;margin:1797px}.c1797>d1797:hover{color:#ff0000;margin:1798px}.c1798>d1798:hover{color:#ff0000;margin:1799px}.c1799>d1799:hover{color:#ff0000;margin:1800px}}a{z:1}
```

## prints {"visit":{"types":["Declaration"],"fields":["source"],"exit":false,"at":[{"type":"Declaration","nth":2,"do":"stop"}]}}: visits

```
Declaration[27,40] source="color:#ff0000"
Declaration[41,51] source="margin:1px"
Declaration[65,78] source="color:#ff0000" !stop
```
