## tokenizes: tokens

```
length 622466, sha256 a2867afe566712ed
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,14] delim[14,15] ident[15,17] colon[17,18] ident[18,23] left-curly-bracket[23,24] ident[24,29] colon[29,
…
5,74096] ident[74096,74098] left-curly-bracket[74098,74099] ident[74099,74103] colon[74103,74104] number[74104,74105]integer right-curly-bracket[74105,74106] right-curly-bracket[74106,74107] end=74107
```

## parses: tree

```
length 1253213, sha256 b0d7c7f6d12304c5
Stylesheet[0,74107]
  rules: AtRule[0,74107] name="media" name[1,6] block[10,74107]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,45]
…
de[1]: Ident[74096,74098] value="z2"
      declarations: Declaration[74099,74105] name="left" name[74099,74103] value[74104,74105]
        value: Number[74104,74105] value=0 integer value[74104,74105]
```

## prints {"mode":"beautify"}: code

```
length 110137, sha256 8d16a25d28036933
@media all {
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
    colo
…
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
  .z1 {
    left: 0;
  }
  .z2 {
    left: 0;
  }
}
```

## prints {"mode":"minify"}: code

```
length 74100, sha256 8d8133a77083aa7f
@media all{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:
…
rgin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}.z1,.z2{left:0}}
```

## prints {"mode":"copy"}: code

```
length 74107, sha256 24920b5ad1583a8e
@media all{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:
…
96px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}.z1{left:0}.z2{left:0}}
```
