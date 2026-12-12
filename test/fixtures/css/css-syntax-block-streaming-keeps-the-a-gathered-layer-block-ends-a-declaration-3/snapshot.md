## tokenizes: tokens

```
length 622693, sha256 4dddf3606c87911b
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] delim[12,13] ident[13,15] delim[15,16] ident[16,18] colon[18,19] ident[19,24] 
…
ace[74109,74110] ident[74110,74111] left-curly-bracket[74111,74112] ident[74112,74113] colon[74113,74114] ident[74114,74115] right-curly-bracket[74115,74116] right-curly-bracket[74116,74117] end=74117
```

## parses: tree

```
length 1293070, sha256 947bdccd320c3d62
Stylesheet[0,74117]
  rules: QualifiedRule[0,74117] block[2,74117]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: AtRule[3,74090] name="layer" name[4,9] block[
…
9,74110] value=" "
      prelude[1]: Ident[74110,74111] value="a"
      declarations: Declaration[74112,74115] name="z" name[74112,74113] value[74114,74115]
        value: Ident[74114,74115] value="k"
```

## prints {"mode":"beautify"}: code

```
length 124560, sha256 436673aa58aa7ca0
.p {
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
  
…
d1798:hover {
      color: red;
      margin: 1799px;
    }
    .c1799>d1799:hover {
      color: red;
      margin: 1800px;
    }
    x: i;
  }
  @layer a {
    y: j;
  }
  @layer a {
    z: k;
  }
}
```

## prints {"mode":"minify"}: code

```
length 74098, sha256 844835c8e15bab19
.p{@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color
…
;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}x:i;y:j;z:k}}
```

## prints {"mode":"copy"}: code

```
length 74117, sha256 99b57dd7bc1fda24
.p{@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color
…
96>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}x:i;}@layer a{y:j}@layer a{z:k}}
```
