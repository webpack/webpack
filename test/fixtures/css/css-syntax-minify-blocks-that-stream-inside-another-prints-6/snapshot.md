## tokenizes: tokens

```
length 616435, sha256 5de4df9927721d53
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] delim[6,7] ident[7,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] semicolon[19,20] ident[20,26] colon[26,27] dim
…
1,70722] ident[70722,70733] left-curly-bracket[70733,70734] ident[70734,70735] colon[70735,70736] number[70736,70737]integer right-curly-bracket[70737,70738] right-curly-bracket[70738,70739] end=70739
```

## parses: tree

```
length 1197941, sha256 e8ae46039be4f620
Stylesheet[0,70739]
  rules: QualifiedRule[0,70739] block[2,70739]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,31] block[9,31]
      prelude
…
 Ident[70722,70733] value="placeholder"
      declarations: Declaration[70734,70737] name="x" name[70734,70735] value[70736,70737]
        value: Number[70736,70737] value=1 integer value[70736,70737]
```

## prints {"mode":"beautify"}: code

```
length 114784, sha256 7b9981fac0c0c216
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
olor: red;
    margin: 1999px;
  }
  .c1999 > d1999 {
    color: red;
    margin: 2000px;
  }
  ::-moz-placeholder {
    x: 1;
  }
  ::-moz-selection {
    y: 1;
  }
  ::placeholder {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
length 70739, sha256 7b688a71b3be0d02
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
6{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}::-moz-placeholder{x:1}::-moz-selection{y:1}::placeholder{x:1}}
```

## prints {"mode":"copy"}: code

```
length 70739, sha256 7b688a71b3be0d02
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
6{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}::-moz-placeholder{x:1}::-moz-selection{y:1}::placeholder{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
length 70716, sha256 e6f041f48788fcd4
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
rgin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}::-moz-selection{y:1}::placeholder{x:1}}
```
