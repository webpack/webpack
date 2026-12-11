## tokenizes: tokens

```
length 653180, sha256 a75073e6769d70a5
comment[0,219|2,217|0,2]/* whitespace[219,220] at-keyword[220,226|221,226] whitespace[226,227] ident[227,230] whitespace[230,231] left-curly-bracket[231,232] whitespace[232,234] at-keyword[234,240|235
…
] whitespace[59527,59528] number[59528,59529]integer whitespace[59529,59530] right-curly-bracket[59530,59531] whitespace[59531,59532] right-curly-bracket[59532,59533] whitespace[59533,59534] end=59534
```

## parses: tree

```
length 1236986, sha256 9b292c7fb5d13590
Stylesheet[219,59534]
  rules[0]: AtRule[220,59284] name="layer" name[221,226] block[231,59284]
    prelude[0]: Whitespace[226,227] value=" "
    prelude[1]: Ident[227,230] value="app"
    prelude[2]:
…
: Whitespace[59518,59519] value=" "
      declarations: Declaration[59521,59530] name="right" name[59521,59526] value[59528,59529]
        value: Number[59528,59529] value=0 integer value[59528,59529]
```

## prints {"mode":"beautify"}: code

```
length 127190, sha256 8ac74a4e8918bafe
@layer app {
  @layer a {
    .first {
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
  
…
398 {
      top: 3399px;
    }
    .f3399 {
      top: 3400px;
    }
    .last {
      bottom: 0;
    }
  }
}@layer solo {
  .kept {
    left: 0;
  }
}@layer other {
  .elsewhere {
    right: 0;
  }
}
```

## prints {"mode":"minify"}: code

```
length 59092, sha256 b1b8aa546a9c7f78
@layer app{@layer a{.first{top:0}.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13
…
3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}.last{bottom:0}}}@layer solo{.kept{left:0}}@layer other{.elsewhere{right:0}}
```

## prints {"mode":"copy"}: code

```
length 59534, sha256 6ccd42130a45a4ce
/* One layer, written twice. The second block is big enough to stream its own
   body, which is where the gather used to lose it — the two then printed as two
   blocks of one layer, which a second pa
…
a second one gathers with
   nothing however big it is. */
@layer solo { .kept { left: 0 } }

/* A block naming another layer is left where it was written. */
@layer other { .elsewhere { right: 0 } }

```
