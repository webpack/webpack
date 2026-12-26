## tokenizes: tokens

```
length 4426, sha256 26fca67c91245ffb
open[0,5|1,4] open[5,8|6,7] open[8,11|9,10] open[11,14|12,13] open[14,17|15,16] open[17,20|18,19] open[20,23|21,22] open[23,26|24,25] open[26,29|27,28] open[29,32|30,31] open[32,35|33,34] open[35,38|3
…
676,677] close[678,682|680,681] close[682,686|684,685] close[686,690|688,689] close[690,694|692,693] close[694,698|696,697] close[698,702|700,701] close[702,706|704,705] close[706,712|708,711] end=712
```

## parses: tree

```
length 21287, sha256 dff4bf23b4279776
Document[0,712]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,712] name="div" name[1,4] con
…
                                                                                                                                                                     childNodes: Text[305,306] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 3832, sha256 206b86688092414e
<div
  ><b
    ><b
      ><b
        ><b
          ><b
            ><b
              ><b
                ><b
                  ><b
                    ><b
                      ><b
                   
…
     ></b
                      ></b
                    ></b
                  ></b
                ></b
              ></b
            ></b
          ></b
        ></b
      ></b
    ></b
  ></div
>
```

## prints {"mode":"minify"}: code

```
length 712, sha256 af392931c9dd9e20
<div><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b>
…
b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></div>
```

## prints {"mode":"copy"}: code

```
length 712, sha256 af392931c9dd9e20
<div><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b><b>
…
b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></b></div>
```
