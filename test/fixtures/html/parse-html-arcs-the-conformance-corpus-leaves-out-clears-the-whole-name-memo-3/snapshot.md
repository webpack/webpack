## tokenizes: tokens

```
length 14860, sha256 d4bfae3a8ecef4fc
open[0,3|1,2] open[3,7|4,6] open[7,12|8,11] open[12,18|13,17] open[18,25|19,24] open[25,33|26,32] open[33,42|34,41] open[42,52|43,51] open[52,63|53,62] open[63,75|64,74] open[75,88|76,87] open[88,102|
…
9792|129284,129791] open[129792,130302|129793,130301] open[130302,130813|130303,130812] open[130813,131325|130814,131324] open[131325,131838|131326,131837] open[131838,132352|131839,132351] end=132352
```

## parses: tree

```
length 448660, sha256 6fdb49639698e01f
Document[0,132352]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,132352] name="z" name[1,2]
…
zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz" name[131839,132351] content[132352,132352] startTag[131838,132352]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[132352,132352]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
length 268336, sha256 2a3d48c2ee9f3868
<z
  ><zz
    ><zzz
      ><zzzz
        ><zzzzz
          ><zzzzzz
            ><zzzzzzz
              ><zzzzzzzz
                ><zzzzzzzzz
                  ><zzzzzzzzzz
                    ><zzzz
…
              ></zzzzzzzzzz
                  ></zzzzzzzzz
                ></zzzzzzzz
              ></zzzzzzz
            ></zzzzzz
          ></zzzzz
        ></zzzz
      ></zzz
    ></zz
  ></z
>
```

## prints {"mode":"copy"}: code

```
length 132352, sha256 0ed2c1c8cdf1b8da
<z><zz><zzz><zzzz><zzzzz><zzzzzz><zzzzzzz><zzzzzzzz><zzzzzzzzz><zzzzzzzzzz><zzzzzzzzzzz><zzzzzzzzzzzz><zzzzzzzzzzzzz><zzzzzzzzzzzzzz><zzzzzzzzzzzzzzz><zzzzzzzzzzzzzzzz><zzzzzzzzzzzzzzzzz><zzzzzzzzzzzz
…
zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz>
```

## prints {"mode":"minify"}: code

```
length 265216, sha256 a0b5f1b60928d69b
<z><zz><zzz><zzzz><zzzzz><zzzzzz><zzzzzzz><zzzzzzzz><zzzzzzzzz><zzzzzzzzzz><zzzzzzzzzzz><zzzzzzzzzzzz><zzzzzzzzzzzzz><zzzzzzzzzzzzzz><zzzzzzzzzzzzzzz><zzzzzzzzzzzzzzzz><zzzzzzzzzzzzzzzzz><zzzzzzzzzzzz
…
zzzzzzzzzzzzzzz></zzzzzzzzzzzzzzzz></zzzzzzzzzzzzzzz></zzzzzzzzzzzzzz></zzzzzzzzzzzzz></zzzzzzzzzzzz></zzzzzzzzzzz></zzzzzzzzzz></zzzzzzzzz></zzzzzzzz></zzzzzzz></zzzzzz></zzzzz></zzzz></zzz></zz></z>
```
