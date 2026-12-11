## tokenizes: tokens

```
length 650795, sha256 7627b1d24f69f630
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[
…
6] left-curly-bracket[59026,59027] ident[59027,59032] colon[59032,59033] ident[59033,59037] right-curly-bracket[59037,59038] right-curly-bracket[59038,59039] right-curly-bracket[59039,59040] end=59040
```

## parses: tree

```
length 1200595, sha256 b8be8765b07cfad2
Stylesheet[0,59040]
  rules: AtRule[0,59040] name="media" name[1,6] block[10,59040]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,33] name="
…
6,59038]
        prelude: Ident[59025,59026] value="c"
        declarations: Declaration[59027,59037] name="color" name[59027,59032] value[59033,59037]
          value: Ident[59033,59037] value="lime"
```

## prints {"mode":"beautify"}: code

```
length 106696, sha256 9d4f691a7e3cc789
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
  @layer x {
    c {
      color: lime;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 59030, sha256 8ed6b3333920c634
@media all{@layer x{a{color:red}c{color:lime}}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{
…
}.f3389{top:3390px}.f3390{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}}
```

## prints {"mode":"copy"}: code

```
length 59040, sha256 56fd52939f5ce184
@media all{@layer x{a{color:red}}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13
…
90{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}@layer x{c{color:lime}}}
```
