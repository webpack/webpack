## tokenizes: tokens

```
length 278265, sha256 2f8b091e452b7fbb
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] delim[28
…
lim[29487,29488] ident[29488,29493] left-curly-bracket[29493,29494] ident[29494,29499] colon[29499,29500] ident[29500,29503] right-curly-bracket[29503,29504] right-curly-bracket[29504,29505] end=29505
```

## parses: tree

```
length 530290, sha256 79ccc6b2009389c4
Stylesheet[0,29505]
  rules: AtRule[0,29505] name="media" name[1,6] block[13,29505]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,
…
alue="."
      prelude[1]: Ident[29488,29493] value="c1799"
      declarations: Declaration[29494,29503] name="color" name[29494,29499] value[29500,29503]
        value: Ident[29500,29503] value="red"
```

## prints {"mode":"beautify"}: code

```
length 54707, sha256 8c3f6529b0ae324f
@media screen {
  .c0 {
    color: red;
  }
  .c1 {
    color: red;
  }
  .c2 {
    color: red;
  }
  .c3 {
    color: red;
  }
  .c4 {
    color: red;
  }
  .c5 {
    color: red;
  }
  .c6 {
    colo
…
or: red;
  }
  .c1794 {
    color: red;
  }
  .c1795 {
    color: red;
  }
  .c1796 {
    color: red;
  }
  .c1797 {
    color: red;
  }
  .c1798 {
    color: red;
  }
  .c1799 {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
length 11515, sha256 3d4fbcfae3400c4a
@media screen{.c0,.c1,.c10,.c100,.c1000,.c1001,.c1002,.c1003,.c1004,.c1005,.c1006,.c1007,.c1008,.c1009,.c101,.c1010,.c1011,.c1012,.c1013,.c1014,.c1015,.c1016,.c1017,.c1018,.c1019,.c102,.c1020,.c1021,.
…
c970,.c971,.c972,.c973,.c974,.c975,.c976,.c977,.c978,.c979,.c98,.c980,.c981,.c982,.c983,.c984,.c985,.c986,.c987,.c988,.c989,.c99,.c990,.c991,.c992,.c993,.c994,.c995,.c996,.c997,.c998,.c999{color:red}}
```

## prints {"mode":"copy"}: code

```
length 29505, sha256 799629447ab25906
@media screen{.c0{color:red}.c1{color:red}.c2{color:red}.c3{color:red}.c4{color:red}.c5{color:red}.c6{color:red}.c7{color:red}.c8{color:red}.c9{color:red}.c10{color:red}.c11{color:red}.c12{color:red}.
…
8{color:red}.c1789{color:red}.c1790{color:red}.c1791{color:red}.c1792{color:red}.c1793{color:red}.c1794{color:red}.c1795{color:red}.c1796{color:red}.c1797{color:red}.c1798{color:red}.c1799{color:red}}
```
