## tokenizes: tokens

```
length 2497, sha256 57b9224dc362ce81
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] whitespace[4,5] delim[5,6] left-curly-bracket[6,7] delim[7,8] whitespace[8,9] delim[9,10] left-curly-bracket[10,11] delim[11,12] whitespace[12,
…
y-bracket[122,123] right-curly-bracket[123,124] right-curly-bracket[124,125] right-curly-bracket[125,126] right-curly-bracket[126,127] right-curly-bracket[127,128] right-curly-bracket[128,129] end=129
```

## parses: tree

```
length 6761, sha256 50bc96c9a2c385e5
Stylesheet[0,129]
  rules: QualifiedRule[0,129] block[2,129]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
    rules: QualifiedRule[3,128] block[6,128]
      prelude[0]: De
…
                    declarations: Declaration[99,104] name="top" name[99,102] value[103,104]
                                                      value: Number[103,104] value=0 integer value[103,104]
```

## prints {"mode":"beautify"}: code

```
length 1457, sha256 a517d81c1e5cac25
.x {
  & & {
    & & {
      & & {
        & & {
          & & {
            & & {
              & & {
                & & {
                  & & {
                    & & {
                      & &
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
.x{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{top:0}}}}}}}}}}}}}}}}}}}}}}}}}
```

## prints {"mode":"copy"}: code

```
.x{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{& &{top:0}}}}}}}}}}}}}}}}}}}}}}}}}
```

## prints {"print":"cssMinify","environment":{"browsers":["chrome 100"]}}: code

```
length 233834, sha256 573cc0f9b6dd0f8a
:is(:is(:is(:is(:is(:is(:is(:is(.x .x) :is(.x .x)) :is(:is(.x .x) :is(.x .x))) :is(:is(:is(.x .x) :is(.x .x)) :is(:is(.x .x) :is(.x .x)))) :is(:is(:is(:is(.x .x) :is(.x .x)) :is(:is(.x .x) :is(.x .x))
…
 &{& &{top:0}}}}}}}}}}}}}}}}}}}}}}}}}"],"names":[],"mappings":"AAAA"}
── warnings
CSS minification: writing every nested rule out would grow the stylesheet past its size bound, so some are left nested
```
