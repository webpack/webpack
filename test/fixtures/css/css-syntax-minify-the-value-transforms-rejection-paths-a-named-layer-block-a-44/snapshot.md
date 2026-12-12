## tokenizes: tokens

```
length 2058279, sha256 a2f3554a6a993444
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-
…
7,181828] left-curly-bracket[181828,181829] ident[181829,181834] colon[181834,181835] hash[181835,181839|181836,181839] right-curly-bracket[181839,181840] right-curly-bracket[181840,181841] end=181841
```

## parses: tree

```
length 3726164, sha256 e36a6d1ac71299c2
Stylesheet[0,181841]
  rules[0]: AtRule[0,23] name="layer" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,22] block[11,
…
: Ident[181827,181828] value="y"
      declarations: Declaration[181829,181839] name="color" name[181829,181834] value[181835,181839]
        value: Hash[181835,181839] value="00f" name[181836,181839]
```

## prints {"mode":"beautify"}: code

```
length 324675, sha256 4b5c2836037328f8
@layer a {
  .x {
    color: red;
  }
}@layer a {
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
    top: 6px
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
length 181821, sha256 c59db1f4213e5319
@layer a{.x{color:red}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.
…
91px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}.y{color:#00f}}
```

## prints {"mode":"copy"}: code

```
length 181841, sha256 09f353a353ab9cfa
@layer a{.x{color:red}}@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{
…
91{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}@layer a{.y{color:#00f}}
```
