## tokenizes: tokens

```
length 651027, sha256 c075f1f4e9d71f9f
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[
…
ly-bracket[59040,59041] ident[59041,59046] colon[59046,59047] hash[59047,59051|59048,59051] right-curly-bracket[59051,59052] right-curly-bracket[59052,59053] right-curly-bracket[59053,59054] end=59054
```

## parses: tree

```
length 1235000, sha256 6427a8389c3871b5
Stylesheet[0,59054]
  rules: AtRule[0,59054] name="media" name[1,6] block[10,59054]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,34] name="
…
elude[1]: Ident[59039,59040] value="y"
        declarations: Declaration[59041,59051] name="color" name[59041,59046] value[59047,59051]
          value: Hash[59047,59051] value="00f" name[59048,59051]
```

## prints {"mode":"beautify"}: code

```
length 127117, sha256 05cfd72115c37c12
@media all {
  @layer a {
    .x {
      color: red;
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
length 59044, sha256 acc91a9a0c5fbccd
@media all{@layer a{.x{color:red}.y{color:#00f}}@layer a.b{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{t
…
.f3389{top:3390px}.f3390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}}
```

## prints {"mode":"copy"}: code

```
length 59054, sha256 06138eb0d44206e7
@media all{@layer a{.x{color:red}}@layer a.b{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{t
…
{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}@layer a{.y{color:#00f}}}
```
