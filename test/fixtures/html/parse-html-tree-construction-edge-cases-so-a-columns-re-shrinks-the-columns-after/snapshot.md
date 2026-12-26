## tokenizes: tokens

```
length 8946599, sha256 858f431bea996d8d
attr[3,9|11,12|10,11|12,13]" open[0,14|1,2] close[14,18|16,17] attr[21,27|29,30|28,29|30,31]" open[18,32|19,20] close[32,36|34,35] attr[39,45|47,48|46,47|48,49]" open[36,50|37,38] close[50,54|52,53] a
…
] close[1440864,1440868|1440866,1440867] attr[1440871,1440877|1440879,1440884|1440878,1440879|1440884,1440885]" open[1440868,1440886|1440869,1440870] close[1440886,1440890|1440888,1440889] end=1440890
```

## parses: tree

```
length 17372508, sha256 6d06de9de67162e9
Document[0,1440890]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="i" name[1,2]
…
0870] content[1440886,1440886] startTag[1440868,1440886] endTag[1440886,1440890]
        attributes: Attribute[1440871,1440885] name="data-n" value="65999" name[1440871,1440877] value[1440879,1440884]
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 1490387, sha256 fef2db895fa8e2ed
<i data-n="0"></i><i data-n="1"></i><i data-n="2"></i><i data-n="3"></i><i
  data-n="4"
></i><i data-n="5"></i><i data-n="6"></i><i data-n="7"></i><i data-n="8"></i><i
  data-n="9"
></i><i data-n="10"
…
ata-n="65991"></i><i data-n="65992"></i><i
  data-n="65993"
></i><i data-n="65994"></i><i data-n="65995"></i><i data-n="65996"></i><i
  data-n="65997"
></i><i data-n="65998"></i><i data-n="65999"></i>
```

## prints {"mode":"minify"}: code

```
length 1308890, sha256 b80a0f0bcbd9a32e
<i data-n=0></i><i data-n=1></i><i data-n=2></i><i data-n=3></i><i data-n=4></i><i data-n=5></i><i data-n=6></i><i data-n=7></i><i data-n=8></i><i data-n=9></i><i data-n=10></i><i data-n=11></i><i dat
…
<i data-n=65990></i><i data-n=65991></i><i data-n=65992></i><i data-n=65993></i><i data-n=65994></i><i data-n=65995></i><i data-n=65996></i><i data-n=65997></i><i data-n=65998></i><i data-n=65999></i>
```

## prints {"mode":"copy"}: code

```
length 1440890, sha256 1532f1fc6220b621
<i data-n="0"></i><i data-n="1"></i><i data-n="2"></i><i data-n="3"></i><i data-n="4"></i><i data-n="5"></i><i data-n="6"></i><i data-n="7"></i><i data-n="8"></i><i data-n="9"></i><i data-n="10"></i><
…
i><i data-n="65991"></i><i data-n="65992"></i><i data-n="65993"></i><i data-n="65994"></i><i data-n="65995"></i><i data-n="65996"></i><i data-n="65997"></i><i data-n="65998"></i><i data-n="65999"></i>
```
