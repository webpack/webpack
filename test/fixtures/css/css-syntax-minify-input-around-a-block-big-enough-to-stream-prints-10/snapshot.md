## tokenizes: tokens

```
length 256115, sha256 1b5284fd500d8c55
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] delim[6,7] ident[7,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] semi
…
acket[28577,28578] at-keyword[28578,28587|28579,28587] whitespace[28587,28588] left-parenthesis[28588,28589] left-parenthesis[28589,28590] ident[28590,28596] right-curly-bracket[28596,28597] end=28597
```

## parses: tree

```
length 500979, sha256 c5d8e1d6907d9f96
Stylesheet[0,28597]
  rules: QualifiedRule[0,28597] block[5,28597]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="q"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: D
…
 SimpleBlock[28588,28597] value="("
        value: SimpleBlock[28589,28597] value="("
          value[0]: Ident[28590,28596] value="displa"
          value[1]: RightCurlyBracket[28596,28597] value="}"
```

## prints {"mode":"beautify"}: code

```
length 45606, sha256 d5e86a1c5c664275
.q .r {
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

…
 847px;
  }
  .c847>d847 {
    color: red;
    margin: 848px;
  }
  .c848>d848 {
    color: red;
    margin: 849px;
  }
  .c849>d849 {
    color: red;
    margin: 850px;
  }
  @supports ((displa}));
}
```

## prints {"mode":"minify"}: code

```
length 28597, sha256 1542f3ffa0ac7ab1
.q .r{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7p
…
rgin:845px}.c845>d845{color:red;margin:846px}.c846>d846{color:red;margin:847px}.c847>d847{color:red;margin:848px}.c848>d848{color:red;margin:849px}.c849>d849{color:red;margin:850px}@supports(displa})}
```

## prints {"mode":"copy"}: code

```
length 28597, sha256 fbb1bb6cd7bbad97
.q .r{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7p
…
rgin:845px}.c845>d845{color:red;margin:846px}.c846>d846{color:red;margin:847px}.c847>d847{color:red;margin:848px}.c848>d848{color:red;margin:849px}.c849>d849{color:red;margin:850px}@supports ((displa}
```
