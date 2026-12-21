## tokenizes: tokens

```
length 616433, sha256 67b5bd0be1041f85
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,28] delim[28,29] ide
…
1,70732] ident[70732,70743] left-curly-bracket[70743,70744] ident[70744,70745] colon[70745,70746] number[70746,70747]integer right-curly-bracket[70747,70748] right-curly-bracket[70748,70749] end=70749
```

## parses: tree

```
length 1197815, sha256 29eb169313063977
Stylesheet[0,70749]
  rules[0]: AtRule[0,22] name="-webkit-keyframes" name[1,18] block[20,22]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="a"
  rules[1]: QualifiedRu
…
 Ident[70732,70743] value="placeholder"
      declarations: Declaration[70744,70747] name="x" name[70744,70745] value[70746,70747]
        value: Number[70746,70747] value=1 integer value[70746,70747]
```

## prints {"mode":"beautify"}: code

```
length 114783, sha256 0fede6f0f379c695
@-webkit-keyframes a {
}
.p {
  .c0 > d0 {
    color: red;
    margin: 1px;
  }
  .c1 > d1 {
    color: red;
    margin: 2px;
  }
  .c2 > d2 {
    color: red;
    margin: 3px;
  }
  .c3 > d3 {
    col
…
}
  .c1998 > d1998 {
    color: red;
    margin: 1999px;
  }
  .c1999 > d1999 {
    color: red;
    margin: 2000px;
  }
  ::-webkit-input-placeholder {
    x: 1;
  }
  ::placeholder {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
length 70749, sha256 40b936127458c32e
@-webkit-keyframes a{}.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{
…
}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}::-webkit-input-placeholder{x:1}::placeholder{x:1}}
```

## prints {"mode":"copy"}: code

```
length 70749, sha256 40b936127458c32e
@-webkit-keyframes a{}.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{
…
}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}::-webkit-input-placeholder{x:1}::placeholder{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
length 70717, sha256 3728e872b505bc69
@-webkit-keyframes a{}.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{
…
95>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}::placeholder{x:1}}
```
