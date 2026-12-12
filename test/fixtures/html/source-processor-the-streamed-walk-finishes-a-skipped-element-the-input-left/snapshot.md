## tokenizes: tokens

```
length 6186788, sha256 87a8444103e293f5
open[0,5|1,4] open[5,14|6,13] open[14,17|15,16] open[17,20|18,19] text[20,21] close[21,25|23,24] close[25,29|27,28] open[29,32|30,31] open[32,35|33,34] text[35,36] close[36,40|38,39] close[40,44|42,43
…
se[599995,599999|599997,599998] open[599999,600002|600000,600001] open[600002,600005|600003,600004] text[600005,600006] close[600006,600010|600008,600009] close[600010,600014|600012,600013] end=600014
```

## parses: tree

```
length 13866358, sha256 384c7c90d291b7ab
Document[0,600014]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,600014] name="div" name[1,
…
            childNodes: Element[600002,600010] name="b" name[600003,600004] content[600005,600006] startTag[600002,600005] endTag[600006,600010]
              childNodes: Text[600005,600006] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[600014,600014]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
length 600030, sha256 0102a15032b01cbb
<div><section><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>
…
</p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></section></div>
```

## prints {"mode":"minify"}: code

```
length 440030, sha256 9213f174b3df738d
<div><section><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b
…
<b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></section></div>
```

## prints {"visit":{"fixture":"walk"}}: visits

```
+html
+head
-head
+body
+div
-div
-body
-html
```

## prints {"mode":"copy"}: code

```
length 600014, sha256 9f85905afbb254c5
<div><section><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>
…
></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p>
```
