## tokenizes: tokens

```
length 650725, sha256 a056cd226ff4bee0
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,2
…
ident[59015,59018] colon[59018,59019] dimension[59019,59025|59019,59023|59023,59025]integer right-curly-bracket[59025,59026] right-curly-bracket[59026,59027] right-curly-bracket[59027,59028] end=59028
```

## parses: tree

```
length 1234463, sha256 c68ebf84234a3b7c
Stylesheet[0,59028]
  rules: AtRule[0,59028] name="layer" name[1,6] block[8,59028]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,28] name="layer
…
        declarations: Declaration[59015,59025] name="top" name[59015,59018] value[59019,59025]
          value: Dimension[59019,59025] name="px" value=3400 integer name[59023,59025] value[59019,59023]
```

## prints {"mode":"beautify"}: code

```
length 127058, sha256 4aa53c3a17a118ee
@layer u {
  @layer a {
    .q {
      top: 0;
    }
  }
  @layer a {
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
length 59012, sha256 0ed719b753482352
@layer u{@layer a{.q{top:0}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:1
…
.f3389{top:3390px}.f3390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}}
```

## prints {"mode":"copy"}: code

```
length 59028, sha256 d9c8e6a576e87968
@layer u{@layer a{.q{top:0}}@layer /*c*/ a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top
…
.f3389{top:3390px}.f3390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}}
```
