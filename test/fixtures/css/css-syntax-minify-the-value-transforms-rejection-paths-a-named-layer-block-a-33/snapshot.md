## tokenizes: tokens

```
length 2058313, sha256 1f20f301b55470b1
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-
…
9,181830] left-curly-bracket[181830,181831] ident[181831,181836] colon[181836,181837] hash[181837,181841|181838,181841] right-curly-bracket[181841,181842] right-curly-bracket[181842,181843] end=181843
```

## parses: tree

```
length 3726248, sha256 173b502359d05f58
Stylesheet[0,181843]
  rules[0]: AtRule[0,23] name="layer" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,22] block[11,
…
: Ident[181829,181830] value="y"
      declarations: Declaration[181831,181841] name="color" name[181831,181836] value[181837,181841]
        value: Hash[181837,181841] value="00f" name[181838,181841]
```

## prints {"mode":"beautify"}: code

```
length 324677, sha256 405f73ff5d382f3e
@layer a {
  .x {
    color: red;
  }
}@layer a.b {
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
    top: 6
…

    top: 10196px;
  }
  .f10196 {
    top: 10197px;
  }
  .f10197 {
    top: 10198px;
  }
  .f10198 {
    top: 10199px;
  }
  .f10199 {
    top: 10200px;
  }
}@layer a {
  .y {
    color: #00f;
  }
}
```

## prints {"mode":"minify"}: code

```
length 181833, sha256 ac53e772b4e1ce83
@layer a{.x{color:red}.y{color:#00f}}@layer a.b{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f1
…
f10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}
```

## prints {"mode":"copy"}: code

```
length 181843, sha256 2a6a393f2da62ebd
@layer a{.x{color:red}}@layer a.b{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f1
…
91{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}@layer a{.y{color:#00f}}
```
