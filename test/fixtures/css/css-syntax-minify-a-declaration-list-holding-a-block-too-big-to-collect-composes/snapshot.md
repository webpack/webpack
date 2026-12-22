## tokenizes: tokens

```
length 615998, sha256 09b6a018cb4c43e9
ident[0,1] colon[1,2] ident[2,3] semicolon[3,4] delim[4,5] ident[5,6] left-curly-bracket[6,7] delim[7,8] ident[8,10] delim[10,11] ident[11,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident
…
[70672,70673] dimension[70673,70679|70673,70677|70677,70679]integer right-curly-bracket[70679,70680] right-curly-bracket[70680,70681] ident[70681,70682] colon[70682,70683] ident[70683,70684] end=70684
```

## parses: tree

```
length 1196982, sha256 5785117d9892580f
Stylesheet[0,70684]
  rules: QualifiedRule[0,70681] block[6,70681]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Semico
…
    declarations[1]: Declaration[70666,70679] name="margin" name[70666,70672] value[70673,70679]
        value: Dimension[70673,70679] name="px" value=2000 integer name[70677,70679] value[70673,70677]
```

## parses: errors

```
error[70684,70684]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
length 114684, sha256 bf0e6e2d2fba59cf
a:b;.x {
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
    color: red;
    margin: 
…
 margin: 1997px;
  }
  .c1997 > d1997 {
    color: red;
    margin: 1998px;
  }
  .c1998 > d1998 {
    color: red;
    margin: 1999px;
  }
  .c1999 > d1999 {
    color: red;
    margin: 2000px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 70681, sha256 dc9290678c2e1ec8
a:b;.x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```

## prints {"mode":"copy"}: code

```
length 70684, sha256 3f11af804bf6ea7a
a:b;.x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7
…
gin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}c:d
```

## prints {"mode":"minify","as":"block-contents"}: code

```
length 70684, sha256 3f11af804bf6ea7a
a:b;.x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7
…
gin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}c:d
```
