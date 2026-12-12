## tokenizes: tokens

```
length 622672, sha256 4a5c3622444da81f
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] colon[15,16] ident[16,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] 
…
ght-curly-bracket[74105,74106] delim[74106,74107] ident[74107,74108] left-curly-bracket[74108,74109] ident[74109,74114] colon[74114,74115] ident[74115,74118] right-curly-bracket[74118,74119] end=74119
```

## parses: tree

```
length 1253467, sha256 a6a1950c9e1ed54d
Stylesheet[0,74119]
  rules[0]: AtRule[0,74087] name="layer" name[1,6] block[8,74087]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,43] b
…
6,74107] value="."
    prelude[1]: Ident[74107,74108] value="w"
    declarations: Declaration[74109,74118] name="color" name[74109,74114] value[74115,74118]
      value: Ident[74115,74118] value="red"
```

## prints {"mode":"beautify"}: code

```
length 110148, sha256 fd5abdd786b33ee7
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
98px;
  }
  .c1798>d1798:hover {
    color: red;
    margin: 1799px;
  }
  .c1799>d1799:hover {
    color: red;
    margin: 1800px;
  }
  x: i;
}@layer a {
  .q {
    top: 0;
  }
}.w {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 74109, sha256 356c1c3330d360a8
@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:re
…
}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}x:i;.q{top:0}}.w{color:red}
```

## prints {"mode":"copy"}: code

```
length 74119, sha256 1ed154b12281c9ad
@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:re
…
796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}x:i;}@layer a{.q{top:0}}.w{color:red}
```
