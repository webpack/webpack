## tokenizes: tokens

```
length 4164588, sha256 02f484f7e226cd26
attr[3,11|13,14|12,13|14,15]" attr[16,24|26,27|25,26|27,28]" attr[29,37|39,40|38,39|40,41]" attr[42,50|52,53|51,52|53,54]" attr[55,63|65,66|64,65|66,67]" attr[68,76|78,79|77,78|79,80]" attr[81,89|91,9
…
043031|1043029,1043030|1043031,1043032]" attr[1043033,1043038|1043040,1043041|1043039,1043040|1043041,1043042]" open[1043020,1043043|1043021,1043022] close[1043043,1043047|1043045,1043046] end=1043047
```

## parses: tree

```
length 7895548, sha256 0c782c5153838cb0
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,1397] name="i" name[1,2] con
…
1,1043022] content[1043043,1043043] startTag[1043020,1043043] endTag[1043043,1043047]
        attributes: Attribute[1043023,1043032] name="class" value="c" name[1043023,1043028] value[1043030,1043031]
```

## parses: errors

```
warning[0,1393]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
length 911035, sha256 71544964aabc20cf
<i data-0-0=1 data-0-1=1 data-0-2=1 data-0-3=1 data-0-4=1 data-0-5=1 data-0-6=1 data-0-7=1 data-0-8=1 data-0-9=1 data-0-10=1 data-0-11=1 data-0-12=1 data-0-13=1 data-0-14=1 data-0-15=1 data-0-16=1 dat
…
ata-659-87=1 data-659-88=1 data-659-89=1 data-659-90=1 data-659-91=1 data-659-92=1 data-659-93=1 data-659-94=1 data-659-95=1 data-659-96=1 data-659-97=1 data-659-98=1 data-659-99=1></i><b class=c></b>
```

## prints {"mode":"minify","check":{"fixture":"printed"}}: code

```
length 911035, sha256 71544964aabc20cf
<i data-0-0=1 data-0-1=1 data-0-2=1 data-0-3=1 data-0-4=1 data-0-5=1 data-0-6=1 data-0-7=1 data-0-8=1 data-0-9=1 data-0-10=1 data-0-11=1 data-0-12=1 data-0-13=1 data-0-14=1 data-0-15=1 data-0-16=1 dat
…
ata-659-87=1 data-659-88=1 data-659-89=1 data-659-90=1 data-659-91=1 data-659-92=1 data-659-93=1 data-659-94=1 data-659-95=1 data-659-96=1 data-659-97=1 data-659-98=1 data-659-99=1></i><b class=c></b>
```

## prints {"mode":"minify","check":{"fixture":"printed"}}: check

```
length 911052, sha256 1ebb7d9be99a90b8
{"asserted":["<i data-0-0=1 data-0-1=1 data-0-2=1 data-0-3=1 data-0-4=1 data-0-5=1 data-0-6=1 data-0-7=1 data-0-8=1 data-0-9=1 data-0-10=1 data-0-11=1 data-0-12=1 data-0-13=1 data-0-14=1 data-0-15=1 d
…
-659-87=1 data-659-88=1 data-659-89=1 data-659-90=1 data-659-91=1 data-659-92=1 data-659-93=1 data-659-94=1 data-659-95=1 data-659-96=1 data-659-97=1 data-659-98=1 data-659-99=1></i><b class=c></b>"]}
```
