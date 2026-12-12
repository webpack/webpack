## tokenizes: tokens

```
length 605781, sha256 124254f6b4b33bca
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] right-curly-bracket[13,14] delim[14,15] ident[15,17] left-curly-bracket[17,18]
…
lim[46899,46900] ident[46900,46904] left-curly-bracket[46904,46905] ident[46905,46910] colon[46910,46911] ident[46911,46914] right-curly-bracket[46914,46915] right-curly-bracket[46915,46916] end=46916
```

## parses: tree

```
length 951746, sha256 936fd7dab3d820a6
Stylesheet[0,46916]
  rules: AtRule[0,46916] name="media" name[1,6] block[8,46916]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,14] bloc
…
value="."
      prelude[1]: Ident[46900,46904] value="keep"
      declarations: Declaration[46905,46914] name="color" name[46905,46910] value[46911,46914]
        value: Ident[46911,46914] value="red"
```

## prints {"mode":"beautify"}: code

```
length 70932, sha256 89e970fc98a91233
@media a {
  .e0 {}
  .e1 {}
  .e2 {}
  .e3 {}
  .e4 {}
  .e5 {}
  .e6 {}
  .e7 {}
  .e8 {}
  .e9 {}
  .e10 {}
  .e11 {}
  .e12 {}
  .e13 {}
  .e14 {}
  .e15 {}
  .e16 {}
  .e17 {}
  .e18 {}
  .e19 {}
…

  .e5986 {}
  .e5987 {}
  .e5988 {}
  .e5989 {}
  .e5990 {}
  .e5991 {}
  .e5992 {}
  .e5993 {}
  .e5994 {}
  .e5995 {}
  .e5996 {}
  .e5997 {}
  .e5998 {}
  .e5999 {}
  .keep {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@media a{.keep{color:red}}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: check

```
{"code":"@media a{.keep{color:red}}"}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: code

```
@media a{.keep{color:red}}
```

## prints {"mode":"copy"}: code

```
length 46916, sha256 9484b60df288d709
@media a{.e0{}.e1{}.e2{}.e3{}.e4{}.e5{}.e6{}.e7{}.e8{}.e9{}.e10{}.e11{}.e12{}.e13{}.e14{}.e15{}.e16{}.e17{}.e18{}.e19{}.e20{}.e21{}.e22{}.e23{}.e24{}.e25{}.e26{}.e27{}.e28{}.e29{}.e30{}.e31{}.e32{}.e3
…
e5977{}.e5978{}.e5979{}.e5980{}.e5981{}.e5982{}.e5983{}.e5984{}.e5985{}.e5986{}.e5987{}.e5988{}.e5989{}.e5990{}.e5991{}.e5992{}.e5993{}.e5994{}.e5995{}.e5996{}.e5997{}.e5998{}.e5999{}.keep{color:red}}
```
