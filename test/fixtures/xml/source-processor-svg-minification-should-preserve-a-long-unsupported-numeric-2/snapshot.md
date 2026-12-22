## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,51|53,30055|52,53|30055,30056]" open[40,30058|41,45|30056,30057]/ close[30058,30064|30060,30063] end=30064
```

## parses: tree

```
length 30426, sha256 87ad2d33ae9d92f6
Document[0,30064]
  childNodes: Element[0,30064] name="svg" name[1,4] content[40,30058] startTag[0,40] endTag[30058,30064]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/sv
…
                                                                                                                                                                          x" name[46,51] value[53,30055]
```

## prints {"mode":"beautify"}: code

```
length 30067, sha256 fa027d567ab2317c
<svg xmlns="http://www.w3.org/2000/svg"><rect
  width="1                                                                                                                                                
…
                                                                                                                                                                                             x"
/></svg>
```

## prints {"mode":"minify"}: code

```
length 30064, sha256 aa8e301fbc7bcde9
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1                                                                                                                                                  
…
                                                                                                                                                                                              x"/></svg>
```

## prints {"mode":"copy"}: code

```
length 30064, sha256 aa8e301fbc7bcde9
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1                                                                                                                                                  
…
                                                                                                                                                                                              x"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
length 30064, sha256 aa8e301fbc7bcde9
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1                                                                                                                                                  
…
                                                                                                                                                                                              x"/></svg>
```
