## tokenizes: tokens

```
length 4164599, sha256 a5da7d7d021e46af
attr[3,11|13,14|12,13|14,15]" attr[16,24|26,27|25,26|27,28]" attr[29,37|39,40|38,39|40,41]" attr[42,50|52,53|51,52|53,54]" attr[55,63|65,66|64,65|66,67]" attr[68,76|78,79|77,78|79,80]" attr[81,89|91,9
…
030,1043031|1043032,1043033]" attr[1043034,1043039|1043041,1043042|1043040,1043041|1043042,1043043]" warning[1043020,1043044]:end-tag-with-attributes close[1043020,1043044|1043022,1043023] end=1043044
```

## parses: tree

```
length 7895279, sha256 3db297f225fff838
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,1397] name="i" name[1,2] con
…
] name="data-659-98" value="1" name[1042984,1042995] value[1042997,1042998]
        attributes[99]: Attribute[1043000,1043015] name="data-659-99" value="1" name[1043000,1043011] value[1043013,1043014]
```

## parses: errors

```
warning[0,1393]:expected-doctype-but-got-start-tag warning[1043020,1043044]:end-tag-with-attributes warning[1043020,1043044]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
length 911020, sha256 af74c78186d55a81
<i data-0-0=1 data-0-1=1 data-0-2=1 data-0-3=1 data-0-4=1 data-0-5=1 data-0-6=1 data-0-7=1 data-0-8=1 data-0-9=1 data-0-10=1 data-0-11=1 data-0-12=1 data-0-13=1 data-0-14=1 data-0-15=1 data-0-16=1 dat
…
data-659-86=1 data-659-87=1 data-659-88=1 data-659-89=1 data-659-90=1 data-659-91=1 data-659-92=1 data-659-93=1 data-659-94=1 data-659-95=1 data-659-96=1 data-659-97=1 data-659-98=1 data-659-99=1></i>
```

## prints {"mode":"minify","check":{"fixture":"printed"}}: code

```
length 911020, sha256 af74c78186d55a81
<i data-0-0=1 data-0-1=1 data-0-2=1 data-0-3=1 data-0-4=1 data-0-5=1 data-0-6=1 data-0-7=1 data-0-8=1 data-0-9=1 data-0-10=1 data-0-11=1 data-0-12=1 data-0-13=1 data-0-14=1 data-0-15=1 data-0-16=1 dat
…
data-659-86=1 data-659-87=1 data-659-88=1 data-659-89=1 data-659-90=1 data-659-91=1 data-659-92=1 data-659-93=1 data-659-94=1 data-659-95=1 data-659-96=1 data-659-97=1 data-659-98=1 data-659-99=1></i>
```

## prints {"mode":"minify","check":{"fixture":"printed"}}: check

```
length 911037, sha256 4d2e342aa74bc395
{"asserted":["<i data-0-0=1 data-0-1=1 data-0-2=1 data-0-3=1 data-0-4=1 data-0-5=1 data-0-6=1 data-0-7=1 data-0-8=1 data-0-9=1 data-0-10=1 data-0-11=1 data-0-12=1 data-0-13=1 data-0-14=1 data-0-15=1 d
…
a-659-86=1 data-659-87=1 data-659-88=1 data-659-89=1 data-659-90=1 data-659-91=1 data-659-92=1 data-659-93=1 data-659-94=1 data-659-95=1 data-659-96=1 data-659-97=1 data-659-98=1 data-659-99=1></i>"]}
```
