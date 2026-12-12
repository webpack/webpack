## tokenizes: tokens

```
length 630581, sha256 61c22c81c606001f
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] 
…
0,66911] ident[66911,66912] left-curly-bracket[66912,66913] ident[66913,66916] colon[66916,66917] number[66917,66918]integer right-curly-bracket[66918,66919] right-curly-bracket[66919,66920] end=66920
```

## parses: tree

```
length 1195300, sha256 7f9471a9430450e4
Stylesheet[0,66920]
  rules: AtRule[0,66920] name="media" name[1,6] block[10,66920]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,20]
…
lude[1]: Ident[66911,66912] value="a"
      declarations: Declaration[66913,66918] name="top" name[66913,66916] value[66917,66918]
        value: Number[66917,66918] value=0 integer value[66917,66918]
```

## prints {"mode":"beautify"}: code

```
length 122950, sha256 601832d12e14dd01
@media all {
  .a {
    top: 0;
  }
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

…

    color: red;
  }
  .f3995 {
    color: red;
  }
  .f3996 {
    color: red;
  }
  .f3997 {
    color: red;
  }
  .f3998 {
    color: red;
  }
  .f3999 {
    color: red;
  }
  .a {
    top: 0;
  }
}
```

## prints {"mode":"minify"}: code

```
length 26921, sha256 07033c59945df2bf
@media all{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f10
…
1,.f972,.f973,.f974,.f975,.f976,.f977,.f978,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}.a{top:0}}
```

## prints {"mode":"copy"}: code

```
length 66920, sha256 ea5d02460789da0b
@media all{.a{top:0}.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{color
…
ed}.f3989{color:red}.f3990{color:red}.f3991{color:red}.f3992{color:red}.f3993{color:red}.f3994{color:red}.f3995{color:red}.f3996{color:red}.f3997{color:red}.f3998{color:red}.f3999{color:red}.a{top:0}}
```
