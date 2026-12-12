## tokenizes: tokens

```
length 616536, sha256 8b651ea90f6511f9
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] delim[6,7] ident[7,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] semicolon[19,20] ident[20,26] colon[26,27] dim
…
curly-bracket[70706,70707] ident[70707,70708] colon[70708,70709] number[70709,70710]integer right-curly-bracket[70710,70711] right-curly-bracket[70711,70712] right-curly-bracket[70712,70713] end=70713
```

## parses: tree

```
length 1197922, sha256 86171c701ceac228
Stylesheet[0,70713]
  rules: QualifiedRule[0,70713] block[2,70713]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,31] block[9,31]
      prelude
…
de[2]: Ident[70705,70706] value="b"
        declarations: Declaration[70707,70710] name="x" name[70707,70708] value[70709,70710]
          value: Number[70709,70710] value=1 integer value[70709,70710]
```

## prints {"mode":"beautify"}: code

```
length 110769, sha256 8116de43619d70c4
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
998>d1998 {
    color: red;
    margin: 1999px;
  }
  .c1999>d1999 {
    color: red;
    margin: 2000px;
  }
  @layer x {
    a,c {
      x: 1;
    }
  }
  @layer x {
    a,b {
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
length 70713, sha256 6b4d283a8dd62686
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{a,c{x:1}}@layer x{a,b{x:1}}}
```
