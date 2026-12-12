## tokenizes: tokens

```
length 1262357, sha256 ae6bafa242ed6265
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] delim[6,7] ident[7,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] semicolon[19,20] ident[20,26] colon[26,27] dim
…
675] ident[100675,100676] whitespace[100676,100677] ident[100677,100678] whitespace[100678,100679] ident[100679,100680] right-curly-bracket[100680,100681] right-curly-bracket[100681,100682] end=100682
```

## parses: tree

```
length 2792258, sha256 81d99ef5a84db88d
Stylesheet[0,100682]
  rules: QualifiedRule[0,100682] block[2,100682]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,31] block[9,31]
      prel
…
 Whitespace[100676,100677] value=" "
        value[29996]: Ident[100677,100678] value="x"
        value[29997]: Whitespace[100678,100679] value=" "
        value[29998]: Ident[100679,100680] value="x"
```

## prints {"mode":"beautify"}: code

```
length 140698, sha256 b4cba75494587881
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
x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x;
  }
}
```

## prints {"mode":"minify"}: code

```
length 100682, sha256 22928fdd8440d611
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
 x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x}}
```

## prints {"mode":"copy"}: code

```
length 100682, sha256 22928fdd8440d611
.p{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7px}.
…
 x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x}}
```
