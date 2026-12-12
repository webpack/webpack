## tokenizes: tokens

```
length 2057825, sha256 d64b0b0765f3694e
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] left-curly-bracket[15,16] right-curly-bracket[16,17] at-keyword[17,23|18,23] left-curly-bracket[23,24] del
…
99] colon[181799,181800] dimension[181800,181807|181800,181805|181805,181807]integer right-curly-bracket[181807,181808] right-curly-bracket[181808,181809] right-curly-bracket[181809,181810] end=181810
```

## parses: tree

```
length 3827339, sha256 7db518ff7776a47c
Stylesheet[0,181810]
  rules: AtRule[0,181810] name="layer" name[1,6] block[8,181810]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,17] name="la
…
rations: Declaration[181796,181807] name="top" name[181796,181799] value[181800,181807]
          value: Dimension[181800,181807] name="px" value=10200 integer name[181805,181807] value[181800,181805]
```

## prints {"mode":"beautify"}: code

```
length 385823, sha256 42ff0fe83505548f
@layer u {
  @layer {}
  @layer {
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
    .f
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
length 181810, sha256 82ac90fbd7229eb1
@layer u{@layer{}@layer{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```

## prints {"mode":"copy"}: code

```
length 181810, sha256 82ac90fbd7229eb1
@layer u{@layer{}@layer{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```
