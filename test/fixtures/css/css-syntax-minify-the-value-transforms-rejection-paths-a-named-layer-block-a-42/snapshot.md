## tokenizes: tokens

```
length 2058228, sha256 9e05528188c957c8
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] delim[17,18] ident[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,2
…
20] colon[181820,181821] dimension[181821,181828|181821,181826|181826,181828]integer right-curly-bracket[181828,181829] right-curly-bracket[181829,181830] right-curly-bracket[181830,181831] end=181831
```

## parses: tree

```
length 3828237, sha256 08920dcaf373e00e
Stylesheet[0,181831]
  rules: AtRule[0,181831] name="layer" name[1,6] block[8,181831]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,32] name="la
…
rations: Declaration[181817,181828] name="top" name[181817,181820] value[181821,181828]
          value: Dimension[181821,181828] name="px" value=10200 integer name[181826,181828] value[181821,181826]
```

## prints {"mode":"beautify"}: code

```
length 385867, sha256 908fa5a730f6c17a
@layer u {
  @layer a.b.c {
    .q {
      top: 0;
    }
  }
  @layer a.b.c {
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
length 181817, sha256 97910456692b73e2
@layer u{@layer a.b.c{.q{top:0}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{t
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```

## prints {"mode":"copy"}: code

```
length 181831, sha256 acb9f3d9a3f559bc
@layer u{@layer a.b.c{.q{top:0}}@layer a.b.c{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{t
…
10190{top:10191px}.f10191{top:10192px}.f10192{top:10193px}.f10193{top:10194px}.f10194{top:10195px}.f10195{top:10196px}.f10196{top:10197px}.f10197{top:10198px}.f10198{top:10199px}.f10199{top:10200px}}}
```
