## tokenizes: tokens

```
length 2253, sha256 fc867b14b2232c33
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,24|22,23] open[24,32|25,31] open[32,37|33,36] open[37,42|38,41] open[42,47|43,46] open[47,52|48,51] open[52,57|53,56] open[57,62|58,61] open[6
…
1] open[492,497|493,496] open[497,502|498,501] open[502,507|503,506] open[507,512|508,511] open[512,517|513,516] open[517,522|518,521] open[522,527|523,526] open[527,532|528,531] text[532,533] end=533
```

## parses: tree

```
length 20381, sha256 d786da4b444cf085
Document[0,533]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,533] name="body" name[16,
…
                                                                                                                                                                     childNodes: Text[532,533] value="x"
```

## parses: errors

```
warning[533,533]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
length 1153, sha256 7ccd47d03eda4302
<!doctype html><body><p><button><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><di
…
</div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></button></p></body>
```

## prints {"mode":"minify"}: code

```
length 1149, sha256 664481a84f377bb4
<!doctype html><body><p><button><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><di
…
div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></button></body>
```

## prints {"mode":"copy"}: code

```
length 533, sha256 e3611d4d63c9d9e8
<!doctype html><body><p><button><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><di
…
div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div>x
```
