## tokenizes: tokens

```
length 423, sha256 b11edb9d952644dd
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,36|32,35] attr[44,51|53,58|52,53|58,59]" attr[60,63|65,69|64,65|69,70]" warning[79,80]:unexpected-null-characte
…
9|80,81]" open[36,82|37,43] close[82,91|84,90] close[91,97|93,96] comment[97,1204|101,1201|97,101]<!-- attr[1210,1217|1219,1224|1218,1219|1224,1225]" open[1204,1226|1205,1209] text[1226,1227] end=1227
```

## parses: tree

```
length 2244, sha256 3285090ea0ee5fcc
Document[0,1227]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,
…
1205,1209] content[1226,1226] startTag[1204,1226]
        attributes: Attribute[1210,1225] name="charset" value="utf-8" name[1210,1217] value[1219,1224]
      childNodes[3]: Text[1226,1227] value="\n"
```

## parses: errors

```
warning[79,80]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
length 1243, sha256 3d868c69000edd3c
<!doctype html><title
  >t</title
><pre
  ><script charset="utf-8" src="a.js" data-x="\u0000"></script></pre><!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><meta
  charset="utf-8"
/>

```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><pre><script charset=utf-8 src=a.js data-x=\u0000></script></pre><meta charset=utf-8>

```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><title>t</title><pre><script src=a.js data-x=\u0000></script></pre><meta charset=utf-8>

```

## prints {"mode":"copy"}: code

```
length 1232, sha256 3e517bfba6170f6a
<!doctype html><title>t</title><pre><script charset="utf-8" src="a.js" data-x="\u0000"></script></pre><!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><meta charset="utf-8">

```
