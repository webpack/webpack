## tokenizes: tokens

```
length 3861, sha256 252d765fb4a65efc
at-keyword[0,9|1,9] whitespace[9,10] function[10,21|10,20] right-parenthesis[21,22] left-curly-bracket[22,23] at-keyword[23,32|24,32] whitespace[32,33] function[33,44|33,43] right-parenthesis[44,45] l
…
y-bracket[577,578] right-curly-bracket[578,579] right-curly-bracket[579,580] right-curly-bracket[580,581] right-curly-bracket[581,582] right-curly-bracket[582,583] right-curly-bracket[583,584] end=584
```

## parses: tree

```
length 6411, sha256 d84945bf782de566
Stylesheet[0,584]
  rules: AtRule[0,584] name="document" name[1,9] block[22,584]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,22] name="url-prefix" name[10,20]
    rules: AtR
…
                  declarations: Declaration[554,559] name="top" name[554,557] value[558,559]
                                                      value: Number[558,559] value=0 integer value[558,559]
```

## prints {"mode":"beautify"}: code

```
length 1912, sha256 cd45b1d9dd1fd30b
@document url-prefix() {
  @document url-prefix() {
    @document url-prefix() {
      @document url-prefix() {
        @document url-prefix() {
          @document url-prefix() {
            @documen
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
length 584, sha256 687d9137a913724c
@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-pr
…
efix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){a{top:0}}}}}}}}}}}}}}}}}}}}}}}}}
```

## prints {"mode":"copy"}: code

```
length 584, sha256 687d9137a913724c
@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-pr
…
efix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){a{top:0}}}}}}}}}}}}}}}}}}}}}}}}}
```

## prints {"print":"cssMinify","environment":{"browsers":["chrome 100","firefox 60"]}}: code

```
length 1000516, sha256 e146d23074a466e1
@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-prefix(){@document url-pr
…
uBAAuB,uBAAuB,uBAAuB,uBAAuB,uBAAuB,uBAAuB,uBAAuB,uBAAuB,uBAAuB"}
── warnings
CSS minification: writing every vendor-prefixed copy would grow the stylesheet past its size bound, so some are not written
```
