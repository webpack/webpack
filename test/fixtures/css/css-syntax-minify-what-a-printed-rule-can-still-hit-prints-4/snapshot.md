## tokenizes: tokens

```
length 616211, sha256 34f7cef406d5a0ce
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,
…
ket[70691,70692] ident[70692,70693] left-curly-bracket[70693,70694] ident[70694,70695] colon[70695,70696] ident[70696,70697] right-curly-bracket[70697,70698] right-curly-bracket[70698,70699] end=70699
```

## parses: tree

```
length 1197275, sha256 5e06bc8e2d619805
Stylesheet[0,70699]
  rules[0]: AtRule[0,70683] name="layer" name[1,6] block[8,70683]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,37] b
…
8] block[70693,70698]
      prelude: Ident[70692,70693] value="a"
      declarations: Declaration[70694,70697] name="b" name[70694,70695] value[70696,70697]
        value: Ident[70696,70697] value="c"
```

## prints {"mode":"beautify"}: code

```
length 110717, sha256 8edf0e84e3e41b3d
@layer x {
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
1997>d1997 {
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
}@layer x {
  a {
    b: c;
  }
}
```

## prints {"mode":"minify"}: code

```
length 70689, sha256 b5c686df0b88aa2b
@layer x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}a{b:c}}
```

## prints {"mode":"copy"}: code

```
length 70699, sha256 ea9d3ba3371adecb
@layer x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}@layer x{a{b:c}}
```
