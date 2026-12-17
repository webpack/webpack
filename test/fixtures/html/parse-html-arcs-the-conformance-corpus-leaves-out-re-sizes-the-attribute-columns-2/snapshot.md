## tokenizes: tokens

```
length 3871802, sha256 45aef4fdede1e3cc
attr[3,4|-1,-1] attr[5,6|-1,-1] open[0,7|1,2] close[7,11|9,10] attr[14,15|-1,-1] attr[16,17|-1,-1] open[11,18|12,13] close[18,22|20,21] attr[25,26|-1,-1] attr[27,28|-1,-1] open[22,29|23,24] close[29,3
…
open[362978,362985|362979,362980] close[362985,362989|362987,362988] attr[362992,362993|-1,-1] attr[362994,362995|-1,-1] open[362989,362996|362990,362991] close[362996,363000|362998,362999] end=363000
```

## parses: tree

```
length 9707219, sha256 b1a5395855eb3ca7
Document[0,363000]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="i" name[1,2] 
…
 startTag[362989,362996] endTag[362996,363000]
        attributes[0]: Attribute[362992,362993] name="a" name[362992,362993]
        attributes[1]: Attribute[362994,362995] name="b" name[362994,362995]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 386570, sha256 0a69d820e3f05e19
<i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i
  a
  b
></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i
  a
  b
></i><i a b></i><i a b></i><i 
…
 a b></i><i
  a
  b
></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i
  a
  b
></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i
  a
  b
></i><i a b></i>
```

## prints {"mode":"minify"}: code

```
length 363000, sha256 c443e70d70da1406
<i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i
…
i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i>
```

## prints {"mode":"copy"}: code

```
length 363000, sha256 c443e70d70da1406
<i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i
…
i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i><i a b></i>
```
