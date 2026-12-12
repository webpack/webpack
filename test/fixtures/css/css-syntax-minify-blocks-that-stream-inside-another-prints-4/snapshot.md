## tokenizes: tokens

```
length 1275881, sha256 bba817e6661c2a01
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,
…
on[141344,141345] ident[141345,141351] colon[141351,141352] dimension[141352,141358|141352,141356|141356,141358]integer right-curly-bracket[141358,141359] right-curly-bracket[141359,141360] end=141360
```

## parses: tree

```
length 2440683, sha256 760b259dd5e1aa48
Stylesheet[0,141360]
  rules[0]: AtRule[0,70683] name="media" name[1,6] block[8,70683]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,37] 
…
ions[1]: Declaration[141345,141358] name="margin" name[141345,141351] value[141352,141358]
        value: Dimension[141352,141358] name="px" value=2000 integer name[141356,141358] value[141352,141356]
```

## prints {"mode":"beautify"}: code

```
length 221364, sha256 c776a880ed59c295
@media a {
  .c0>d0 {
    color: red;
    margin: 1px;
  }
  .c1>d1 {
    color: red;
    margin: 2px;
  }
  .c2>d2 {
    color: red;
    margin: 3px;
  }
  .c3>d3 {
    color: red;
    margin: 4px;
 
…
ed;
    margin: 1997px;
  }
  .c1997>d1997 {
    color: red;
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
}
```

## prints {"mode":"minify"}: code

```
length 141360, sha256 3821322de09a8779
@media a{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```

## prints {"mode":"copy"}: code

```
length 141360, sha256 3821322de09a8779
@media a{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```
