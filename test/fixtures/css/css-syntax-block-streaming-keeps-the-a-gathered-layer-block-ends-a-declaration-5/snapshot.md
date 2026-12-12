## tokenizes: tokens

```
length 518944, sha256 9e5acd18c2a78733
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] delim[27
…
curly-bracket[55041,55042] ident[55042,55045] colon[55045,55046] number[55046,55047]integer right-curly-bracket[55047,55048] right-curly-bracket[55048,55049] right-curly-bracket[55049,55050] end=55050
```

## parses: tree

```
length 984441, sha256 3cd01dd8e2274bf7
Stylesheet[0,55050]
  rules: AtRule[0,55050] name="layer" name[1,6] block[12,55050]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="outer"
    rules[0]: QualifiedRule[13,2
…
[1]: Ident[55040,55041] value="q"
        declarations: Declaration[55042,55047] name="top" name[55042,55045] value[55046,55047]
          value: Number[55046,55047] value=0 integer value[55046,55047]
```

## prints {"mode":"beautify"}: code

```
length 101307, sha256 cb63c2acb22ab3d2
@layer outer {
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
  .f5 {
    color: red;
  }
  .f6 {
    color
…

  }
  .f3297 {
    color: red;
  }
  .f3298 {
    color: red;
  }
  .f3299 {
    color: red;
  }
  @layer a {
    x: i;
  }
  .mid {
    margin: 0;
  }
  @layer a {
    .q {
      top: 0;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 22051, sha256 b631323426c75b33
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
976,.f977,.f978,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{x:i;.q{top:0}}.mid{margin:0}}
```

## prints {"mode":"copy"}: code

```
length 55050, sha256 0e17376b5221e681
@layer outer{.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{color:red}.f
…
.f3291{color:red}.f3292{color:red}.f3293{color:red}.f3294{color:red}.f3295{color:red}.f3296{color:red}.f3297{color:red}.f3298{color:red}.f3299{color:red}@layer a{x:i}.mid{margin:0}@layer a{.q{top:0}}}
```
