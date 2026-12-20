## tokenizes: tokens

```
length 135197, sha256 7a0f93699dd27aa4
open[0,3|1,2] open[3,6|4,5] open[6,9|7,8] open[9,12|10,11] open[12,15|13,14] open[15,18|16,17] open[18,21|19,20] open[21,24|22,23] open[24,27|25,26] open[27,30|28,29] open[30,33|31,32] open[33,36|34,3
…
980,14981] open[14982,14985|14983,14984] open[14985,14988|14986,14987] open[14988,14991|14989,14990] open[14991,14994|14992,14993] open[14994,14997|14995,14996] open[14997,15000|14998,14999] end=15000
```

## parses: tree

```
length 25517924, sha256 144351785c83f8f8
Document[0,15000]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15000] name="i" name[1,2] c
…
                                                                                                  childNodes: Element[14997,15000] name="i" name[14998,14999] content[15000,15000] startTag[14997,15000]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[15000,15000]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
length 38120, sha256 ea5e47f4212d9f0e
<i
  ><i
    ><i
      ><i
        ><i
          ><i
            ><i
              ><i
                ><i
                  ><i
                    ><i
                      ><i
                     
…
       ></i
                      ></i
                    ></i
                  ></i
                ></i
              ></i
            ></i
          ></i
        ></i
      ></i
    ></i
  ></i
>
```

## prints {"mode":"copy"}: code

```
length 15000, sha256 8e1644414e5afb60
<i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i
…
i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i>
```

## prints {"mode":"minify"}: code

```
length 35000, sha256 bb149eeb641980b5
<i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i><i
…
</i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i></i>
```
