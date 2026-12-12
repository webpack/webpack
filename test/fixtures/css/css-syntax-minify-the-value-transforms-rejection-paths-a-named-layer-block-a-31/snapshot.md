## tokenizes: tokens

```
length 651259, sha256 36a17e29898cc49d
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,23] left-c
…
2] left-curly-bracket[59052,59053] ident[59053,59058] colon[59058,59059] ident[59059,59063] right-curly-bracket[59063,59064] right-curly-bracket[59064,59065] right-curly-bracket[59065,59066] end=59066
```

## parses: tree

```
length 1201398, sha256 16076b321879bf92
Stylesheet[0,59066]
  rules: AtRule[0,59066] name="media" name[1,6] block[10,59066]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,35] name="
…
2,59064]
        prelude: Ident[59051,59052] value="c"
        declarations: Declaration[59053,59063] name="color" name[59053,59058] value[59059,59063]
          value: Ident[59059,59063] value="lime"
```

## prints {"mode":"beautify"}: code

```
length 106766, sha256 44e95bc5a382e494
@media all {
  @layer x.k {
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
  .f5 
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
    @layer x {
      b {
        top: 0;
      }
    }
  }
  @layer x.k {
    c {
      color: lime;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 59054, sha256 219deb0ee668ad26
@media all{@layer x.k{a{color:red}c{color:lime}}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f1
…
390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.y{@layer x{b{top:0}}}}
```

## prints {"mode":"copy"}: code

```
length 59066, sha256 709fb9e0d1afbe93
@media all{@layer x.k{a{color:red}}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f
…
:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.y{@layer x{b{top:0}}}@layer x.k{c{color:lime}}}
```
