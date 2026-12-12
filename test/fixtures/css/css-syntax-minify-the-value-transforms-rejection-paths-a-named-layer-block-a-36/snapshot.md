## tokenizes: tokens

```
length 4230665, sha256 590e516961be6364
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25
…
97] colon[373797,373798] dimension[373798,373805|373798,373803|373803,373805]integer right-curly-bracket[373805,373806] right-curly-bracket[373806,373807] right-curly-bracket[373807,373808] end=373808
```

## parses: tree

```
length 7792810, sha256 01e1756a77a49da6
Stylesheet[0,373808]
  rules: AtRule[0,373808] name="layer" name[1,6] block[8,373808]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,19] name="la
…
ations: Declaration[373793,373805] name="left" name[373793,373797] value[373798,373805]
          value: Dimension[373798,373805] name="px" value=10200 integer name[373803,373805] value[373798,373803]
```

## prints {"mode":"beautify"}: code

```
length 781828, sha256 7c8d8aa33f1c99dc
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
5 {
      left: 10196px;
    }
    .g10196 {
      left: 10197px;
    }
    .g10197 {
      left: 10198px;
    }
    .g10198 {
      left: 10199px;
    }
    .g10199 {
      left: 10200px;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 373788, sha256 bfe626f1eef280fc
@layer u{@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f14{
…
:10191px}.g10191{left:10192px}.g10192{left:10193px}.g10193{left:10194px}.g10194{left:10195px}.g10195{left:10196px}.g10196{left:10197px}.g10197{left:10198px}.g10198{left:10199px}.g10199{left:10200px}}}
```

## prints {"mode":"copy"}: code

```
length 373808, sha256 14182324da310cbb
@layer u{@layer a{}@layer a{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:
…
:10191px}.g10191{left:10192px}.g10192{left:10193px}.g10193{left:10194px}.g10194{left:10195px}.g10195{left:10196px}.g10196{left:10197px}.g10197{left:10198px}.g10198{left:10199px}.g10199{left:10200px}}}
```
