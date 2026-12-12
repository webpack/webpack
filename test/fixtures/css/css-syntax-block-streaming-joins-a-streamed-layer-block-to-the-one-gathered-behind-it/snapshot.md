## tokenizes: tokens

```
length 2205920, sha256 469cca0e42e0f010
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,25] left-curly-bracket[
…
racket[220140,220141] ident[220141,220146] colon[220146,220147] ident[220147,220151] right-curly-bracket[220151,220152] right-curly-bracket[220152,220153] right-curly-bracket[220153,220154] end=220154
```

## parses: tree

```
length 4119057, sha256 71d156d760297cc7
Stylesheet[0,220154]
  rules[0]: AtRule[0,55036] name="media" name[1,6] block[12,55036]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: AtRule[13,5501
…
    prelude[1]: Ident[220139,220140] value="q"
        declarations: Declaration[220141,220151] name="color" name[220141,220146] value[220147,220151]
          value: Ident[220147,220151] value="teal"
```

## prints {"mode":"beautify"}: code

```
length 424944, sha256 5c02c423a8ffef07
@media print {
  @layer x {
    .f0 {
      color: red;
    }
    .f1 {
      color: red;
    }
    .f2 {
      color: red;
    }
    .f3 {
      color: red;
    }
    .f4 {
      color: red;
    }
  
…
f3298 {
    color: red;
  }
  .f3299 {
    color: red;
  }
  @layer a {
    [x="a,.q,b"] {
      color: teal;
    }
  }
  .mid {
    margin: 0;
  }
  @layer a {
    .q {
      color: teal;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 88127, sha256 a1e5bbea713cf7e3
@media print{@layer x{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,
…
8,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{.q,[x="a,.q,b"]{color:teal}}.mid{margin:0}}
```

## prints {"mode":"copy"}: code

```
length 220154, sha256 d824ff8a85874eea
@media print{@layer x{.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{col
…
lor:red}.f3293{color:red}.f3294{color:red}.f3295{color:red}.f3296{color:red}.f3297{color:red}.f3298{color:red}.f3299{color:red}@layer a{[x="a,.q,b"]{color:teal}}.mid{margin:0}@layer a{.q{color:teal}}}
```
