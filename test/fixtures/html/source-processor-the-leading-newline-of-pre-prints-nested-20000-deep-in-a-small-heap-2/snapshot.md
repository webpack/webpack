## tokenizes: tokens

```
length 2648925, sha256 88f2780192a9e187
open[0,5|1,4] open[5,8|6,7] open[8,13|9,12] open[13,16|14,15] open[16,21|17,20] open[21,24|22,23] open[24,29|25,28] open[29,32|30,31] open[32,37|33,36] open[37,40|38,39] open[40,45|41,44] open[45,48|4
…
359973,359974] close[359975,359981|359977,359980] close[359981,359985|359983,359984] close[359985,359991|359987,359990] close[359991,359995|359993,359994] close[359995,360001|359997,360000] end=360001
```

## parses: tree

```
length 1605633537, sha256 79ae7832474e3486
Document[0,360001]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,360001] name="svg" svg nam
…
                                                                                                                                                               childNodes: Text[160000,160001] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 363121, sha256 0bfe5de26b1d3776
<svg
  ><g
    ><svg
      ><g
        ><svg
          ><g
            ><svg
              ><g
                ><svg
                  ><g
                    ><svg
                      ><g
         
…
                      ></svg
                    ></g
                  ></svg
                ></g
              ></svg
            ></g
          ></svg
        ></g
      ></svg
    ></g
  ></svg
>
```

## prints {"mode":"minify"}: code

```
length 360001, sha256 2d38c63395253c00
<svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g>
…
</g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg>
```

## prints {"mode":"copy"}: code

```
length 360001, sha256 2d38c63395253c00
<svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g><svg><g>
…
</g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg></g></svg>
```
