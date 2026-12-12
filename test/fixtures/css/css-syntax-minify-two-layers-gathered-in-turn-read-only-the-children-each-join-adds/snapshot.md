## tokenizes: tokens

```
length 5264, sha256 fee9a5e275583e9b
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] ident[13,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] righ
…
-curly-bracket[469,470] delim[470,471] ident[471,472] left-curly-bracket[472,473] ident[473,476] colon[476,477] number[477,478]integer right-curly-bracket[478,479] right-curly-bracket[479,480] end=480
```

## parses: tree

```
length 8710, sha256 200363e68a386b8e
Stylesheet[0,480]
  rules[0]: AtRule[0,24] name="layer" name[1,6] block[8,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,23] block[12,23]
…
471] value="."
      prelude[1]: Ident[471,472] value="y"
      declarations: Declaration[473,478] name="top" name[473,476] value[477,478]
        value: Number[477,478] value=0 integer value[477,478]
```

## prints {"mode":"beautify"}: code

```
length 831, sha256 2992b030fe130657
@layer a {
  .a0 {
    z-index: 0;
  }
}@layer b {
  .b0 {
    z-index: 0;
  }
}@layer a {
  .a1 {
    z-index: 1;
  }
}@layer b {
  .b1 {
    z-index: 1;
  }
}@layer a {
  .a2 {
    z-index: 2;
  }
}
…
  @media print {
    .m2 {
      top: 2px;
    }
  }
}@layer b {
  @media print {
    .n2 {
      top: 2px;
    }
  }
}@layer c {}@layer c {
  .x {
    top: 0;
  }
}@layer c {
  .y {
    top: 0;
  }
}
```

## prints {"mode":"minify"}: code

```
@layer a{.a0{z-index:0}.a2{z-index:2}.a3{z-index:3}.a1{z-index:1}@media print{.m0{top:0}.m1{top:1px}.m2{top:2px}}}@layer b{.b0{z-index:0}.b1{z-index:1}.b2{z-index:2}.b3{z-index:3}@media print{.n0{top:0}.n1{top:1px}.n2{top:2px}}}@layer c{.x,.y{top:0}}
```

## prints {"mode":"copy"}: code

```
length 480, sha256 3b478f214aefbb05
@layer a{.a0{z-index:0}}@layer b{.b0{z-index:0}}@layer a{.a1{z-index:1}}@layer b{.b1{z-index:1}}@layer a{.a2{z-index:2}}@layer b{.b2{z-index:2}}@layer a{.a3{z-index:3}}@layer b{.b3{z-index:3}}@layer a
…
p:0px}}}@layer a{@media print{.m1{top:1px}}}@layer b{@media print{.n1{top:1px}}}@layer a{@media print{.m2{top:2px}}}@layer b{@media print{.n2{top:2px}}}@layer c{}@layer c{.x{top:0}}@layer c{.y{top:0}}
```
