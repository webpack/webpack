## tokenizes: tokens

```
length 616753, sha256 97568fa774dc6faf
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] delim[6,7] ident[7,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] semicolon[19,20] ident[20,26] colon[26,27] dim
…
curly-bracket[70718,70719] ident[70719,70720] colon[70720,70721] number[70721,70722]integer right-curly-bracket[70722,70723] right-curly-bracket[70723,70724] right-curly-bracket[70724,70725] end=70725
```

## parses: tree

```
length 1198176, sha256 838169d5e7a900b3
Stylesheet[0,70725]
  rules: QualifiedRule[0,70725] block[2,70725]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,31] block[9,31]
      prelude
…
elude: Ident[70717,70718] value="a"
        declarations: Declaration[70719,70722] name="x" name[70719,70720] value[70721,70722]
          value: Number[70721,70722] value=1 integer value[70721,70722]
```

## prints {"mode":"beautify"}: code

```
length 110808, sha256 c1fa8a3fad44a64b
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
 1999px;
  }
  .c1999>d1999 {
    color: red;
    margin: 2000px;
  }
  @layer x {
    c {
      x: 1;
    }
  }
  @layer x {
    b {
      x: 1;
    }
  }
  @layer x {
    a {
      x: 1;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 70697, sha256 d520ba89a23b49a7
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{a,b,c{x:1}}}
```

## prints {"mode":"copy"}: code

```
length 70725, sha256 5b65fefdda47e168
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{c{x:1}}@layer x{b{x:1}}@layer x{a{x:1}}}
```
