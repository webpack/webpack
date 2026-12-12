## tokenizes: tokens

```
length 2058088, sha256 a31123cd10429dc5
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] righ
…
et[181808,181809] ident[181809,181812] colon[181812,181813] dimension[181813,181820|181813,181818|181818,181820]integer right-curly-bracket[181820,181821] right-curly-bracket[181821,181822] end=181822
```

## parses: tree

```
length 3725949, sha256 0bbfa07d674afc01
Stylesheet[0,181822]
  rules[0]: AtRule[0,19] name="layer" name[1,6] block[8,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,18] block[11,
…
larations: Declaration[181809,181820] name="top" name[181809,181812] value[181813,181820]
        value: Dimension[181813,181820] name="px" value=10200 integer name[181818,181820] value[181813,181818]
```

## prints {"mode":"beautify"}: code

```
length 324654, sha256 797b36c8f57c7dfa
@layer a {
  .b {
    top: 0;
  }
}@layer a {
  .a {
    top: 0;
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
 
…
0194 {
    top: 10195px;
  }
  .f10195 {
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
```

## prints {"mode":"minify"}: code

```
length 181806, sha256 495d9b681a6b2b9a
@layer a{.a,.b{top:0}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f
…
f10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}
```

## prints {"mode":"copy"}: code

```
length 181822, sha256 e6078b50e1e78a79
@layer a{.b{top:0}}@layer a{.a{top:0}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}
…
f10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}
```
