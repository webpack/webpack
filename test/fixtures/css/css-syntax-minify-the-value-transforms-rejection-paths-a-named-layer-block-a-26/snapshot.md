## tokenizes: tokens

```
length 650968, sha256 4d158633444e74c1
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[
…
9] left-curly-bracket[59049,59050] ident[59050,59055] colon[59055,59056] ident[59056,59060] right-curly-bracket[59060,59061] right-curly-bracket[59061,59062] right-curly-bracket[59062,59063] end=59063
```

## parses: tree

```
length 1200921, sha256 5ae450ba8baf3985
Stylesheet[0,59063]
  rules: AtRule[0,59063] name="media" name[1,6] block[10,59063]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,33] name="
…
9,59061]
        prelude: Ident[59048,59049] value="c"
        declarations: Declaration[59050,59060] name="color" name[59050,59055] value[59056,59060]
          value: Ident[59056,59060] value="lime"
```

## prints {"mode":"beautify"}: code

```
length 106733, sha256 3eca4a41129a5ccb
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
op: 3397px;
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
  .b {
    content: "@layer x{";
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
length 59053, sha256 ec096863382e573f
@media all{@layer x{a{color:red}c{color:lime}}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{
…
90{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.b{content:"@layer x{"}}
```

## prints {"mode":"copy"}: code

```
length 59063, sha256 523562494b4eda40
@media all{@layer x{a{color:red}}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13
…
p:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.b{content:"@layer x{"}@layer x{c{color:lime}}}
```
