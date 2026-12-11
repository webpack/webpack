## tokenizes: tokens

```
length 616400, sha256 636f3517778c8578
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] ident[19,20] 
…
] dimension[70702,70705|70702,70703|70703,70705]integer whitespace[70705,70706] left-parenthesis[70706,70707] error[70713,70713]:eof-in-comment comment[70707,70713|70709,70713|70707,70709]/* end=70713
```

## parses: tree

```
length 1233734, sha256 5394afcfc4246a87
Stylesheet[0,70713]
  rules: AtRule[0,70713] name="media" name[1,6] block[12,70713]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,1
…
e[0]: Dimension[70702,70705] name="px" value=1 integer name[70703,70705] value[70702,70703]
          value[1]: Whitespace[70705,70706] value=" "
          value[2]: SimpleBlock[70706,70713] value="("
```

## parses: errors

```
error[70713,70713]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
length 126762, sha256 404aa75936a5f075
@media print {
  a {
    b: 1;
  }
  a {
    b.c0>d0 {
      color: red;
      margin: 1px;
    }
    .c1>d1 {
      color: red;
      margin: 2px;
    }
    .c2>d2 {
      color: red;
      margin: 3
…
 margin: 1998px;
    }
    .c1998>d1998 {
      color: red;
      margin: 1999px;
    }
    .c1999>d1999 {
      color: red;
      margin: 2000px;
    }
    .a {
      --x: 1px (/*!k*}*/);
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 70713, sha256 c47c50677eddaa88
@media print{a{b:1}a{b.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{col
…
995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}.a{--x:1px (/*!k*}
```

## prints {"mode":"copy"}: code

```
length 70713, sha256 c47c50677eddaa88
@media print{a{b:1}a{b.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{col
…
995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}.a{--x:1px (/*!k*}
```
