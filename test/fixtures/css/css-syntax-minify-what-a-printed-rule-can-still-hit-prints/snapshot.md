## tokenizes: tokens

```
length 616229, sha256 888790b88123ab69
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] delim[6,7] ident[7,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] semicolon[19,20] ident[20,26] colon[26,27] dim
…
4] ident[70684,70685] colon[70685,70686] number[70686,70687]integer right-curly-bracket[70687,70688] ident[70688,70689] colon[70689,70690] ident[70690,70691] right-curly-bracket[70691,70692] end=70692
```

## parses: tree

```
length 1197475, sha256 7aadc25e00e2d151
Stylesheet[0,70692]
  rules: QualifiedRule[0,70692] block[2,70692]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,31] block[9,31]
      prelude
…
        value: Number[70686,70687] value=1 integer value[70686,70687]
    declarations: Declaration[70688,70691] name="c" name[70688,70689] value[70690,70691]
      value: Ident[70690,70691] value="d"
```

## prints {"mode":"beautify"}: code

```
length 110727, sha256 2c71836011d12921
.p {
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
  }
  .
…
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
  b {
    x: 1;
  }
  a {
    x: 1;
  }
  c: d;
}
```

## prints {"mode":"minify"}: code

```
length 70688, sha256 408493546dec4855
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}a,b{x:1}c:d}
```

## prints {"mode":"copy"}: code

```
length 70692, sha256 36cb106c8209acd7
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}b{x:1}a{x:1}c:d}
```
