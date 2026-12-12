## tokenizes: tokens

```
length 1223765, sha256 0c016ed2d86b3f2b
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] right-curly-bracket[13,14] delim[14,15] ident[15,17] left-curly-bracket[17,18]
…
-bracket[93789,93790] delim[93790,93791] ident[93791,93796] left-curly-bracket[93796,93797] right-curly-bracket[93797,93798] right-curly-bracket[93798,93799] right-curly-bracket[93799,93800] end=93800
```

## parses: tree

```
length 1951411, sha256 d90f3f27ed9ea0a0
Stylesheet[0,93800]
  rules: AtRule[0,93800] name="media" name[1,6] block[8,93800]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,14] bloc
…
 Ident[93783,93788] value="e5998"
      rules[5999]: QualifiedRule[93790,93798] block[93796,93798]
        prelude[0]: Delim[93790,93791] value="."
        prelude[1]: Ident[93791,93796] value="e5999"
```

## prints {"mode":"beautify"}: code

```
length 153809, sha256 1482a2ab60e30088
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
  }
}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: check

```
{"code":""}
```

## prints {"mode":"copy"}: code

```
length 93800, sha256 b4317b438868d9f5
@media a{.e0{}.e1{}.e2{}.e3{}.e4{}.e5{}.e6{}.e7{}.e8{}.e9{}.e10{}.e11{}.e12{}.e13{}.e14{}.e15{}.e16{}.e17{}.e18{}.e19{}.e20{}.e21{}.e22{}.e23{}.e24{}.e25{}.e26{}.e27{}.e28{}.e29{}.e30{}.e31{}.e32{}.e3
…
5975{}.e5976{}.e5977{}.e5978{}.e5979{}.e5980{}.e5981{}.e5982{}.e5983{}.e5984{}.e5985{}.e5986{}.e5987{}.e5988{}.e5989{}.e5990{}.e5991{}.e5992{}.e5993{}.e5994{}.e5995{}.e5996{}.e5997{}.e5998{}.e5999{}}}
```
