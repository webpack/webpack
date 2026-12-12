## tokenizes: tokens

```
length 632007, sha256 c0246b26e901cf93
at-keyword[0,6|1,6] whitespace[6,7] ident[7,9] left-curly-bracket[9,10] at-keyword[10,16|11,16] whitespace[16,17] ident[17,19] left-curly-bracket[19,20] at-keyword[20,26|21,26] whitespace[26,27] ident
…
urly-bracket[74897,74898] right-curly-bracket[74898,74899] right-curly-bracket[74899,74900] right-curly-bracket[74900,74901] right-curly-bracket[74901,74902] right-curly-bracket[74902,74903] end=74903
```

## parses: tree

```
length 4011906, sha256 ff4026a8e7905471
Stylesheet[0,74903]
  rules: AtRule[0,74903] name="media" name[1,6] block[9,74903]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,9] value="m0"
    rules: AtRule[10,74902] name="med
…
                                                                                                         value: Dimension[74826,74832] name="px" value=1800 integer name[74830,74832] value[74826,74830]
```

## prints {"mode":"beautify"}: code

```
length 1114372, sha256 6c5f798634f728be
@media m0 {
  @media m1 {
    @media m2 {
      @media m3 {
        @media m4 {
          @media m5 {
            @media m6 {
              @media m7 {
                @media m8 {
                  @m
…
                 }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 74903, sha256 5c5d0f3a3c52a9d9
@media m0{@media m1{@media m2{@media m3{@media m4{@media m5{@media m6{@media m7{@media m8{@media m9{@media m10{@media m11{@media m12{@media m13{@media m14{@media m15{@media m16{@media m17{@media m18{@
…
}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}
```

## prints {"mode":"copy"}: code

```
length 74903, sha256 5c5d0f3a3c52a9d9
@media m0{@media m1{@media m2{@media m3{@media m4{@media m5{@media m6{@media m7{@media m8{@media m9{@media m10{@media m11{@media m12{@media m13{@media m14{@media m15{@media m16{@media m17{@media m18{@
…
}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}
```
