## tokenizes: tokens

```
length 9538599, sha256 471bbb6fa8ba687c
attr[3,9|11,12|10,11|12,13]" open[0,14|1,2] close[14,18|16,17] attr[21,27|29,30|28,29|30,31]" open[18,32|19,20] close[32,36|34,35] attr[39,45|47,48|46,47|48,49]" open[36,50|37,38] close[50,54|52,53] a
…
] close[1528864,1528868|1528866,1528867] attr[1528871,1528877|1528879,1528884|1528878,1528879|1528884,1528885]" open[1528868,1528886|1528869,1528870] close[1528886,1528890|1528888,1528889] end=1528890
```

## parses: tree

```
length 18476508, sha256 4ea22ef57b5f5f94
Document[0,1528890]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="i" name[1,2]
…
8870] content[1528886,1528886] startTag[1528868,1528886] endTag[1528886,1528890]
        attributes: Attribute[1528871,1528885] name="data-n" value="69999" name[1528871,1528877] value[1528879,1528884]
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 1581387, sha256 1f692535c92cd1ad
<i data-n="0"></i><i data-n="1"></i><i data-n="2"></i><i data-n="3"></i><i
  data-n="4"
></i><i data-n="5"></i><i data-n="6"></i><i data-n="7"></i><i data-n="8"></i><i
  data-n="9"
></i><i data-n="10"
…
ata-n="69991"></i><i data-n="69992"></i><i
  data-n="69993"
></i><i data-n="69994"></i><i data-n="69995"></i><i data-n="69996"></i><i
  data-n="69997"
></i><i data-n="69998"></i><i data-n="69999"></i>
```

## prints {"mode":"minify"}: code

```
length 1388890, sha256 b372eefd83111409
<i data-n=0></i><i data-n=1></i><i data-n=2></i><i data-n=3></i><i data-n=4></i><i data-n=5></i><i data-n=6></i><i data-n=7></i><i data-n=8></i><i data-n=9></i><i data-n=10></i><i data-n=11></i><i dat
…
<i data-n=69990></i><i data-n=69991></i><i data-n=69992></i><i data-n=69993></i><i data-n=69994></i><i data-n=69995></i><i data-n=69996></i><i data-n=69997></i><i data-n=69998></i><i data-n=69999></i>
```

## prints {"mode":"copy"}: code

```
length 1528890, sha256 222d9e1fa6233347
<i data-n="0"></i><i data-n="1"></i><i data-n="2"></i><i data-n="3"></i><i data-n="4"></i><i data-n="5"></i><i data-n="6"></i><i data-n="7"></i><i data-n="8"></i><i data-n="9"></i><i data-n="10"></i><
…
i><i data-n="69991"></i><i data-n="69992"></i><i data-n="69993"></i><i data-n="69994"></i><i data-n="69995"></i><i data-n="69996"></i><i data-n="69997"></i><i data-n="69998"></i><i data-n="69999"></i>
```
