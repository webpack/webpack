## tokenizes: tokens

```
length 951853, sha256 55801a8ecc1e4612
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] delim[27
…
racket[100952,100953] ident[100953,100958] colon[100958,100959] ident[100959,100963] right-curly-bracket[100963,100964] right-curly-bracket[100964,100965] right-curly-bracket[100965,100966] end=100966
```

## parses: tree

```
length 1800914, sha256 7ddb5e9301ee3b9c
Stylesheet[0,100966]
  rules: AtRule[0,100966] name="layer" name[1,6] block[12,100966]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="outer"
    rules[0]: QualifiedRule[1
…
    prelude[1]: Ident[100951,100952] value="q"
        declarations: Declaration[100953,100963] name="color" name[100953,100958] value[100959,100963]
          value: Ident[100959,100963] value="lime"
```

## prints {"mode":"beautify"}: code

```
length 185036, sha256 5f3920da1dfd3755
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
d;
  }
  .f5998 {
    color: red;
  }
  .f5999 {
    color: red;
  }
  @layer a {
    .p {
      color: teal;
    }
  }
  .mid {
    margin: 0;
  }
  @layer a {
    .q {
      color: lime;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 40966, sha256 383ebbc16743720d
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{.p{color:teal}.q{color:lime}}.mid{margin:0}}
```

## prints {"mode":"copy"}: code

```
length 100966, sha256 1ed13ed3f8fc416e
@layer outer{.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{color:red}.f
…
}.f5992{color:red}.f5993{color:red}.f5994{color:red}.f5995{color:red}.f5996{color:red}.f5997{color:red}.f5998{color:red}.f5999{color:red}@layer a{.p{color:teal}}.mid{margin:0}@layer a{.q{color:lime}}}
```
