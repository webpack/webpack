## tokenizes: tokens

```
length 650674, sha256 c9aa2181eefba6b4
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,23] left-curly-bracket[
…
ly-bracket[59015,59016] ident[59016,59021] colon[59021,59022] hash[59022,59026|59023,59026] right-curly-bracket[59026,59027] right-curly-bracket[59027,59028] right-curly-bracket[59028,59029] end=59029
```

## parses: tree

```
length 1234398, sha256 ac0512d35f880227
Stylesheet[0,59029]
  rules: AtRule[0,59029] name="media" name[1,6] block[10,59029]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,59004] nam
…
elude[1]: Ident[59014,59015] value="y"
        declarations: Declaration[59016,59026] name="color" name[59016,59021] value[59022,59026]
          value: Hash[59022,59026] value="00f" name[59023,59026]
```

## prints {"mode":"beautify"}: code

```
length 127065, sha256 cc3a91b2966421dd
@media all {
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
    .f4 {
      top: 5px;
    }
    .f5 {
    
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
length 59019, sha256 bace4677c8be3e6a
@media all{@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f1
…
0px}.f3390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.y{color:#00f}}}
```

## prints {"mode":"copy"}: code

```
length 59029, sha256 6197e0771da4b626
@media all{@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f1
…
{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}@layer a{.y{color:#00f}}}
```
