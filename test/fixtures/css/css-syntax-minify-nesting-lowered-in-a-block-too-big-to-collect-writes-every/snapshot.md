## tokenizes: tokens

```
length 615966, sha256 5655a7107e48bef7
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,13] semicolon[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] left-curly-bracket[20,21] ident[21,26] colon[26,27]
…
69,70672] semicolon[70672,70673] ident[70673,70679] colon[70679,70680] dimension[70680,70686|70680,70684|70684,70686]integer right-curly-bracket[70686,70687] right-curly-bracket[70687,70688] end=70688
```

## parses: tree

```
length 1196960, sha256 4bd66c05b2ec74d7
Stylesheet[0,70688]
  rules: QualifiedRule[0,70688] block[2,70688]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    declarations: Declaration[3,13] name="color" name[3,8] 
…
    declarations[1]: Declaration[70673,70686] name="margin" name[70673,70679] value[70680,70686]
        value: Dimension[70680,70686] name="px" value=2000 integer name[70684,70686] value[70680,70684]
```

## prints {"mode":"beautify"}: code

```
length 114695, sha256 2f5e2043f57c5b3f
.p {
  color: blue;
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
length 70688, sha256 a635632b2918089c
.p{color:blue;.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;m
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```

## prints {"mode":"copy"}: code

```
length 70688, sha256 a635632b2918089c
.p{color:blue;.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;m
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
length 76687, sha256 7329a31188f37bbd
.p{color:blue}.p .c0>d0{color:red;margin:1px}.p .c1>d1{color:red;margin:2px}.p .c2>d2{color:red;margin:3px}.p .c3>d3{color:red;margin:4px}.p .c4>d4{color:red;margin:5px}.p .c5>d5{color:red;margin:6px}
…
.p .c1995>d1995{color:red;margin:1996px}.p .c1996>d1996{color:red;margin:1997px}.p .c1997>d1997{color:red;margin:1998px}.p .c1998>d1998{color:red;margin:1999px}.p .c1999>d1999{color:red;margin:2000px}
```
