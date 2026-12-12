## tokenizes: tokens

```
length 951987, sha256 01d52a9bd9d1a225
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] delim[27
…
racket[100960,100961] ident[100961,100966] colon[100966,100967] ident[100967,100971] right-curly-bracket[100971,100972] right-curly-bracket[100972,100973] right-curly-bracket[100973,100974] end=100974
```

## parses: tree

```
length 1801142, sha256 efdcb3f1e640ccdb
Stylesheet[0,100974]
  rules: AtRule[0,100974] name="layer" name[1,6] block[12,100974]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="outer"
    rules[0]: QualifiedRule[1
…
    prelude[1]: Ident[100959,100960] value="q"
        declarations: Declaration[100961,100971] name="color" name[100961,100966] value[100967,100971]
          value: Ident[100967,100971] value="teal"
```

## prints {"mode":"beautify"}: code

```
length 185044, sha256 c93aba01fbc3b94d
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
 .f5998 {
    color: red;
  }
  .f5999 {
    color: red;
  }
  @layer a {
    .p:not(.r) {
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
length 40974, sha256 5cd307a31ce6e1a2
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{.p:not(.r){color:teal}.q{color:teal}}.mid{margin:0}}
```

## prints {"mode":"copy"}: code

```
length 100974, sha256 efa246fafe1ad233
@layer outer{.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{color:red}.f
…
color:red}.f5993{color:red}.f5994{color:red}.f5995{color:red}.f5996{color:red}.f5997{color:red}.f5998{color:red}.f5999{color:red}@layer a{.p:not(.r){color:teal}}.mid{margin:0}@layer a{.q{color:teal}}}
```
