## tokenizes: tokens

```
length 651191, sha256 fe9c21de048dba3f
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[
…
8] left-curly-bracket[59048,59049] ident[59049,59054] colon[59054,59055] ident[59055,59059] right-curly-bracket[59059,59060] right-curly-bracket[59060,59061] right-curly-bracket[59061,59062] end=59062
```

## parses: tree

```
length 1201218, sha256 700e3288b1bcdb43
Stylesheet[0,59062]
  rules: AtRule[0,59062] name="media" name[1,6] block[10,59062]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,33] name="
…
8,59060]
        prelude: Ident[59047,59048] value="c"
        declarations: Declaration[59049,59059] name="color" name[59049,59054] value[59055,59059]
          value: Ident[59055,59059] value="lime"
```

## prints {"mode":"beautify"}: code

```
length 106762, sha256 422ff3cd0ac251ee
@media all {
  @layer x {
    a {
      color: red;
    }
  }
  .f0 {
    top: 1px;
  }
  .f1 {
    top: 2px;
  }
  .f2 {
    top: 3px;
  }
  .f3 {
    top: 4px;
  }
  .f4 {
    top: 5px;
  }
  .f5 {

…
  top: 3398px;
  }
  .f3398 {
    top: 3399px;
  }
  .f3399 {
    top: 3400px;
  }
  .y {
    @layer q {
      b {
        top: 0;
      }
    }
  }
  @layer x {
    c {
      color: lime;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 59052, sha256 215cf41ad2ab2957
@media all{@layer x{a{color:red}c{color:lime}}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{
…
390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.y{@layer q{b{top:0}}}}
```

## prints {"mode":"copy"}: code

```
length 59062, sha256 db05bcfcee146e4c
@media all{@layer x{a{color:red}}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13
…
op:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.y{@layer q{b{top:0}}}@layer x{c{color:lime}}}
```
