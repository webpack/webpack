## tokenizes: tokens

```
length 650771, sha256 204af405ce273659
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,2
…
ident[59018,59021] colon[59021,59022] dimension[59022,59028|59022,59026|59026,59028]integer right-curly-bracket[59028,59029] right-curly-bracket[59029,59030] right-curly-bracket[59030,59031] end=59031
```

## parses: tree

```
length 1234591, sha256 15f06cb933fb9032
Stylesheet[0,59031]
  rules: AtRule[0,59031] name="layer" name[1,6] block[8,59031]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,30] name="layer
…
        declarations: Declaration[59018,59028] name="top" name[59018,59021] value[59022,59028]
          value: Dimension[59022,59028] name="px" value=3400 integer name[59026,59028] value[59022,59026]
```

## prints {"mode":"beautify"}: code

```
length 127062, sha256 ab453477080cdc14
@layer u {
  @layer a.b {
    .q {
      top: 0;
    }
  }
  @layer a.b {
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
    
…
   }
    .f3395 {
      top: 3396px;
    }
    .f3396 {
      top: 3397px;
    }
    .f3397 {
      top: 3398px;
    }
    .f3398 {
      top: 3399px;
    }
    .f3399 {
      top: 3400px;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 59014, sha256 0be1849b52ad3719
@layer u{@layer a.b{.q{top:0}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top
…
.f3389{top:3390px}.f3390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}}
```

## prints {"mode":"copy"}: code

```
length 59031, sha256 021de089daa9e9e1
@layer u{@layer a.b{.q{top:0}}@layer a/*c*/.b{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{
…
.f3389{top:3390px}.f3390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}}
```
