## tokenizes: tokens

```
length 2022, sha256 7e2372c5dc56b5c8
ident[0,1] colon[1,2] ident[2,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] ident[24,32] left-curly-bracket[32,33] ident[33,3
…
y-bracket[238,239] right-curly-bracket[239,240] right-curly-bracket[240,241] right-curly-bracket[241,242] right-curly-bracket[242,243] right-curly-bracket[243,244] right-curly-bracket[244,245] end=245
```

## parses: tree

```
length 5212, sha256 281afacebbc4451e
Stylesheet[0,245]
  rules: QualifiedRule[0,245] block[10,245]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,10] value="autofill"
    rules: Qualifie
…
                            declarations: Declaration[220,225] name="top" name[220,223] value[224,225]
                                            value: Number[224,225] value=0 integer value[224,225]
```

## prints {"mode":"beautify"}: code

```
length 1108, sha256 40aefcfbdd3c75b7
a:autofill {
  a:autofill {
    a:autofill {
      a:autofill {
        a:autofill {
          a:autofill {
            a:autofill {
              a:autofill {
                a:autofill {
           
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
a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{top:0}}}}}}}}}}}}}}}}}}}}
```

## prints {"mode":"copy"}: code

```
a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{top:0}}}}}}}}}}}}}}}}}}}}
```

## prints {"print":"cssMinify","environment":{"browsers":["chrome 100","firefox 60"]}}: code

```
length 606774, sha256 63534c23221829f5
a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:autofill{a:-webkit-autofill{a:-webkit-autofill{a:-webkit-autofill{a:-webkit-autofill{a:-webkit-autofill{a:-webkit-autofill{a:-webkit-autofill{a
…
}}"],"names":[],"mappings":"AAAA,WAAW,WAAW,WAAW,WAAW,WAAW,WAAW"}
── warnings
CSS minification: writing every vendor-prefixed copy would grow the stylesheet past its size bound, so some are not written
```
