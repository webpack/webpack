## tokenizes: tokens

```
length 2058078, sha256 f220cd3a48b3f5e1
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,2
…
12] colon[181812,181813] dimension[181813,181820|181813,181818|181818,181820]integer right-curly-bracket[181820,181821] right-curly-bracket[181821,181822] right-curly-bracket[181822,181823] end=181823
```

## parses: tree

```
length 3827857, sha256 bb3a3ac1010a3871
Stylesheet[0,181823]
  rules: AtRule[0,181823] name="layer" name[1,6] block[8,181823]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,28] name="la
…
rations: Declaration[181809,181820] name="top" name[181809,181812] value[181813,181820]
          value: Dimension[181813,181820] name="px" value=10200 integer name[181818,181820] value[181813,181818]
```

## prints {"mode":"beautify"}: code

```
length 385860, sha256 e528909adb5f31ce
@layer u {
  @layer a {
    .q {
      top: 0;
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
    }
  
…
10195 {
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
length 181813, sha256 258a054d379845cd
@layer u{@layer a{.q{top:0}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:1
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```

## prints {"mode":"copy"}: code

```
length 181823, sha256 e02f5d57459b1fcf
@layer u{@layer a{.q{top:0}}@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"mergeRules":false}}: code

```
length 181823, sha256 e02f5d57459b1fcf
@layer u{@layer a{.q{top:0}}@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```
