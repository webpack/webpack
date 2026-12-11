## tokenizes: tokens

```
length 650989, sha256 b42a38b240c405bf
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[
…
ly-bracket[59038,59039] ident[59039,59044] colon[59044,59045] hash[59045,59049|59046,59049] right-curly-bracket[59049,59050] right-curly-bracket[59050,59051] right-curly-bracket[59051,59052] end=59052
```

## parses: tree

```
length 1234908, sha256 596e6c171a9ceea7
Stylesheet[0,59052]
  rules: AtRule[0,59052] name="media" name[1,6] block[10,59052]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,34] name="
…
elude[1]: Ident[59037,59038] value="y"
        declarations: Declaration[59039,59049] name="color" name[59039,59044] value[59045,59049]
          value: Hash[59045,59049] value="00f" name[59046,59049]
```

## prints {"mode":"beautify"}: code

```
length 127115, sha256 09a55ac40cfc2d8d
@media all {
  @layer a {
    .x {
      color: red;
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
  
…
96 {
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
  @layer a {
    .y {
      color: #00f;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 59032, sha256 473ab6a7e35dbbef
@media all{@layer a{.x{color:red}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13
…
0px}.f3390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.y{color:#00f}}}
```

## prints {"mode":"copy"}: code

```
length 59052, sha256 c4e15325cff718e7
@media all{@layer a{.x{color:red}}@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top
…
{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}@layer a{.y{color:#00f}}}
```
