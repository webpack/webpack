## tokenizes: tokens

```
length 123163, sha256 bf8fc394e08787ab
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] delim[6,7] ident[7,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] semicolon[19,20] ident[20,26] colon[26,27] dim
…
] dimension[14132,14135|14132,14133|14133,14135]integer whitespace[14135,14136] left-parenthesis[14136,14137] error[14143,14143]:eof-in-comment comment[14137,14143|14139,14143|14137,14139]/* end=14143
```

## parses: tree

```
length 245115, sha256 6dbf97ebf99e3d8d
Stylesheet[0,14143]
  rules: QualifiedRule[0,14143] block[2,14143]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,31] block[9,31]
      prelude
…
value[0]: Dimension[14132,14135] name="px" value=1 integer name[14133,14135] value[14132,14133]
        value[1]: Whitespace[14135,14136] value=" "
        value[2]: SimpleBlock[14136,14143] value="("
```

## parses: errors

```
error[14143,14143]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
length 22664, sha256 daae5ed1e55c9b0d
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

  .c422>d422 {
    color: red;
    margin: 423px;
  }
  .c423>d423 {
    color: red;
    margin: 424px;
  }
  .c424>d424 {
    color: red;
    margin: 425px;
  }
  .a {
    --x: 1px (/*!k*}*/);
  }
}
```

## prints {"mode":"minify"}: code

```
length 14143, sha256 02d3b49e0f89b432
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
argin:420px}.c420>d420{color:red;margin:421px}.c421>d421{color:red;margin:422px}.c422>d422{color:red;margin:423px}.c423>d423{color:red;margin:424px}.c424>d424{color:red;margin:425px}.a{--x:1px (/*!k*}
```

## prints {"mode":"copy"}: code

```
length 14143, sha256 02d3b49e0f89b432
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
argin:420px}.c420>d420{color:red;margin:421px}.c421>d421{color:red;margin:422px}.c422>d422{color:red;margin:423px}.c423>d423{color:red;margin:424px}.c424>d424{color:red;margin:425px}.a{--x:1px (/*!k*}
```
