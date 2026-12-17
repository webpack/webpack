## tokenizes: tokens

```
length 573950, sha256 2addfb15c241ed96
attr[3,9|11,12|10,11|12,13]" open[0,14|1,2] close[14,18|16,17] attr[21,27|29,30|28,29|30,31]" open[18,32|19,20] close[32,36|34,35] attr[39,45|47,48|46,47|48,49]" open[36,50|37,38] close[50,54|52,53] a
…
,103865|103849,103850] close[103865,103869|103867,103868] attr[103872,103878|103880,103884|103879,103880|103884,103885]" open[103869,103886|103870,103871] close[103886,103890|103888,103889] end=103890
```

## parses: tree

```
length 1201859, sha256 00e3b5d6f62cac6a
Document[0,103890]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="i" name[1,2] 
…
ame[103870,103871] content[103886,103886] startTag[103869,103886] endTag[103886,103890]
        attributes: Attribute[103872,103885] name="data-n" value="4999" name[103872,103878] value[103880,103884]
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 107637, sha256 76c338e78716e6d5
<i data-n="0"></i><i data-n="1"></i><i data-n="2"></i><i data-n="3"></i><i
  data-n="4"
></i><i data-n="5"></i><i data-n="6"></i><i data-n="7"></i><i data-n="8"></i><i
  data-n="9"
></i><i data-n="10"
…
></i><i data-n="4991"></i><i data-n="4992"></i><i
  data-n="4993"
></i><i data-n="4994"></i><i data-n="4995"></i><i data-n="4996"></i><i
  data-n="4997"
></i><i data-n="4998"></i><i data-n="4999"></i>
```

## prints {"mode":"minify"}: code

```
length 93890, sha256 668e45f2d0daa759
<i data-n=0></i><i data-n=1></i><i data-n=2></i><i data-n=3></i><i data-n=4></i><i data-n=5></i><i data-n=6></i><i data-n=7></i><i data-n=8></i><i data-n=9></i><i data-n=10></i><i data-n=11></i><i dat
…
=4989></i><i data-n=4990></i><i data-n=4991></i><i data-n=4992></i><i data-n=4993></i><i data-n=4994></i><i data-n=4995></i><i data-n=4996></i><i data-n=4997></i><i data-n=4998></i><i data-n=4999></i>
```

## prints {"mode":"copy"}: code

```
length 103890, sha256 71e59dd781d0a603
<i data-n="0"></i><i data-n="1"></i><i data-n="2"></i><i data-n="3"></i><i data-n="4"></i><i data-n="5"></i><i data-n="6"></i><i data-n="7"></i><i data-n="8"></i><i data-n="9"></i><i data-n="10"></i><
…
"4990"></i><i data-n="4991"></i><i data-n="4992"></i><i data-n="4993"></i><i data-n="4994"></i><i data-n="4995"></i><i data-n="4996"></i><i data-n="4997"></i><i data-n="4998"></i><i data-n="4999"></i>
```
