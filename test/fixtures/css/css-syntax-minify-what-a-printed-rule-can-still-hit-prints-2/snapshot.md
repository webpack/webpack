## tokenizes: tokens

```
length 616452, sha256 a144687e5c9446bb
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] delim[6,7] ident[7,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] semicolon[19,20] ident[20,26] colon[26,27] dim
…
1] left-curly-bracket[70701,70702] ident[70702,70703] colon[70703,70704] ident[70704,70705] right-curly-bracket[70705,70706] right-curly-bracket[70706,70707] right-curly-bracket[70707,70708] end=70708
```

## parses: tree

```
length 1197590, sha256 7c036152e081aecb
Stylesheet[0,70708]
  rules: QualifiedRule[0,70708] block[2,70708]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,31] block[9,31]
      prelude
…
ck[70701,70706]
        prelude: Ident[70700,70701] value="d"
        declarations: Declaration[70702,70705] name="e" name[70702,70703] value[70704,70705]
          value: Ident[70704,70705] value="f"
```

## prints {"mode":"beautify"}: code

```
length 114763, sha256 0c8dbf0662296b10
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
    color: red;
    margin: 4px;
…
c1998 > d1998 {
    color: red;
    margin: 1999px;
  }
  .c1999 > d1999 {
    color: red;
    margin: 2000px;
  }
  @layer x {
     {
    }
  }
  x {
  }
  @layer x {
    d {
      e: f;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 70693, sha256 9bdbb56aca2908f2
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{d{e:f}}}
```

## prints {"mode":"copy"}: code

```
length 70708, sha256 085b5ef65802d63c
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
r:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{{}}x{}@layer x{d{e:f}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
length 70693, sha256 9bdbb56aca2908f2
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{d{e:f}}}
```
