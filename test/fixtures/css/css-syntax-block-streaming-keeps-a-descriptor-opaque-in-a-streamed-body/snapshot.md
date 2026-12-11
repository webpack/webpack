## tokenizes: tokens

```
length 622454, sha256 acb44b44be06808f
at-keyword[0,9|1,9] whitespace[9,10] function[10,14|10,13] right-parenthesis[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,19] delim[19,20] ident[20,22] colon[22,23] ident[23,28] left-curly-b
…
 number[74104,74105]integer comma[74105,74106] number[74106,74107]integer right-parenthesis[74107,74108] dimension[74108,74114|74108,74112|74112,74114]number right-curly-bracket[74114,74115] end=74115
```

## parses: tree

```
length 1253171, sha256 2aba02f1d6782f17
Stylesheet[0,74115]
  rules: AtRule[0,74115] name="function" name[1,9] block[15,74115]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,15] name="--f" name[10,13]
    rules[0]: Q
…
]: Comma[74105,74106] value=","
        value[4]: Number[74106,74107] value=0 integer value[74106,74107]
      value[1]: Dimension[74108,74114] name="px" value=0.5 name[74112,74114] value[74108,74112]
```

## prints {"mode":"beautify"}: code

```
length 110122, sha256 35917294ef9fa123
@function --f() {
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
 {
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
  result: rgb(255,0,0)0.50px;
}
```

## prints {"mode":"minify"}: code

```
length 74115, sha256 aae586ce7c735e1e
@function --f(){.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{c
…
x}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}result:rgb(255,0,0)0.50px}
```

## prints {"mode":"copy"}: code

```
length 74115, sha256 aae586ce7c735e1e
@function --f(){.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{c
…
x}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}result:rgb(255,0,0)0.50px}
```
