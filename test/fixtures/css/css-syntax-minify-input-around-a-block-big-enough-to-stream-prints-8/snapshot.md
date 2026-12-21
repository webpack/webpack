## tokenizes: tokens

```
length 122914, sha256 1834ebce07a011b2
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] delim[4,5] ident[5,7] delim[7,8] ident[8,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] semicolon[20,21] ident[21,27] col
…
09,14112] semicolon[14112,14113] ident[14113,14119] colon[14119,14120] dimension[14120,14125|14120,14123|14123,14125]integer right-curly-bracket[14125,14126] right-curly-bracket[14126,14127] end=14127
```

## parses: tree

```
length 244699, sha256 c31f51ea832111eb
Stylesheet[0,14127]
  rules: QualifiedRule[0,14127] block[2,14127]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,32] block[10,32]
      prelud
…
     declarations[1]: Declaration[14113,14125] name="margin" name[14113,14119] value[14120,14125]
        value: Dimension[14120,14125] name="px" value=425 integer name[14123,14125] value[14120,14123]
```

## prints {"mode":"beautify"}: code

```
length 23480, sha256 571f3823f9bd07e6
.p {
  a.c0 > d0 {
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
    margin: 4px
…
: red;
    margin: 422px;
  }
  .c422 > d422 {
    color: red;
    margin: 423px;
  }
  .c423 > d423 {
    color: red;
    margin: 424px;
  }
  .c424 > d424 {
    color: red;
    margin: 425px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 14127, sha256 e3a026db79075dd8
.p{a.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}
…
>d419{color:red;margin:420px}.c420>d420{color:red;margin:421px}.c421>d421{color:red;margin:422px}.c422>d422{color:red;margin:423px}.c423>d423{color:red;margin:424px}.c424>d424{color:red;margin:425px}}
```

## prints {"mode":"copy"}: code

```
length 14127, sha256 e3a026db79075dd8
.p{a.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}
…
>d419{color:red;margin:420px}.c420>d420{color:red;margin:421px}.c421>d421{color:red;margin:422px}.c422>d422{color:red;margin:423px}.c423>d423{color:red;margin:424px}.c424>d424{color:red;margin:425px}}
```

## prints {"mode":"minify","environment":{"browsers":["safari 9"]}}: code

```
length 14127, sha256 e3a026db79075dd8
.p{a.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}
…
>d419{color:red;margin:420px}.c420>d420{color:red;margin:421px}.c421>d421{color:red;margin:422px}.c422>d422{color:red;margin:423px}.c423>d423{color:red;margin:424px}.c424>d424{color:red;margin:425px}}
```
