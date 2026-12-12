## tokenizes: tokens

```
length 2057909, sha256 478993274983d240
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25
…
03] colon[181803,181804] dimension[181804,181811|181804,181809|181809,181811]integer right-curly-bracket[181811,181812] right-curly-bracket[181812,181813] right-curly-bracket[181813,181814] end=181814
```

## parses: tree

```
length 3827543, sha256 bdd27b1cf247f431
Stylesheet[0,181814]
  rules: AtRule[0,181814] name="layer" name[1,6] block[8,181814]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,19] name="la
…
rations: Declaration[181800,181811] name="top" name[181800,181803] value[181804,181811]
          value: Dimension[181804,181811] name="px" value=10200 integer name[181809,181811] value[181804,181809]
```

## prints {"mode":"beautify"}: code

```
length 385827, sha256 8dc6861b7a7c5031
@layer u {
  @layer a {}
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
  
…
f10195 {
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
  }
}
```

## prints {"mode":"minify"}: code

```
length 181804, sha256 ee9b93edd97ce955
@layer u{@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f14{
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```

## prints {"mode":"copy"}: code

```
length 181814, sha256 2705bbca6c1d98a4
@layer u{@layer a{}@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```
