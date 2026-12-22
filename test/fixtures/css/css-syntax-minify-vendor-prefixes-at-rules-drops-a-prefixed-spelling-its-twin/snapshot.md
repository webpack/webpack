## tokenizes: tokens

```
length 650669, sha256 17eb93a1f763b835
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] colon[11,12] colon[12,13] ident[13,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,48] right-curly-bracket[48
…
lon[59033,59034] ident[59034,59045] left-curly-bracket[59045,59046] ident[59046,59051] colon[59051,59052] ident[59052,59055] right-curly-bracket[59055,59056] right-curly-bracket[59056,59057] end=59057
```

## parses: tree

```
length 1200532, sha256 0a5a6541d428cc11
Stylesheet[0,59057]
  rules: AtRule[0,59057] name="media" name[1,6] block[10,59057]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,49]
…
:"
      prelude[2]: Ident[59034,59045] value="placeholder"
      declarations: Declaration[59046,59055] name="color" name[59046,59051] value[59052,59055]
        value: Ident[59052,59055] value="red"
```

## prints {"mode":"beautify"}: code

```
length 106688, sha256 12a4454db33ff83a
@media all {
  ::-webkit-input-placeholder {
    color: red;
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
  ::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
length 59057, sha256 262e5a5d0df42a51
@media all{::-webkit-input-placeholder{color:red}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f
…
0{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
length 59057, sha256 262e5a5d0df42a51
@media all{::-webkit-input-placeholder{color:red}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f
…
0{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
length 59019, sha256 cb16481d55a1e5dc
@media all{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f14{top:15p
…
0{top:3391px}.f3391{top:3392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}::placeholder{color:red}}
```
