## tokenizes: tokens

```
length 622603, sha256 40903a41462f1e01
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] left-curly-bracket[13,14] ident[14,20] colon[20,21] string[21,24|22,23] semicolon[24,25] ident[25,33] colon[33,34] ident[34,39] semicolon[39,40] delim
…
 number[74135,74136]integer comma[74136,74137] number[74137,74138]integer right-parenthesis[74138,74139] dimension[74139,74145|74139,74143|74143,74145]number right-curly-bracket[74145,74146] end=74146
```

## parses: tree

```
length 1253485, sha256 44eb8f9923ae6f8b
Stylesheet[0,74146]
  rules: AtRule[0,74146] name="property" name[1,9] block[13,74146]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="--x"
    declarations[0]: Declarat
…
    declarations[1]: Declaration[74099,74112] name="margin" name[74099,74105] value[74106,74112]
        value: Dimension[74106,74112] name="px" value=1800 integer name[74110,74112] value[74106,74110]
```

## prints {"mode":"beautify"}: code

```
length 110161, sha256 3d5f2f7c25babe36
@property --x {
  syntax: "*";
  inherits: false;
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
    margi
…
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
  initial-value: rgb(255,0,0)0.50px;
}
```

## prints {"mode":"minify"}: code

```
length 74146, sha256 6ccdf98b472b7eb9
@property --x{syntax:"*";inherits:false;.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;m
…
6>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}initial-value:rgb(255,0,0)0.50px}
```

## prints {"mode":"copy"}: code

```
length 74146, sha256 6ccdf98b472b7eb9
@property --x{syntax:"*";inherits:false;.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;m
…
6>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}initial-value:rgb(255,0,0)0.50px}
```
