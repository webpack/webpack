## tokenizes: tokens

```
length 1291147, sha256 452eae822d5116a6
open[0,5|1,4] open[5,10|6,9] open[10,15|11,14] open[15,20|16,19] open[20,25|21,24] open[25,30|26,29] open[30,35|31,34] open[35,40|36,39] open[40,45|41,44] open[45,50|46,49] open[50,55|51,54] open[55,6
…
219967,219970] close[219971,219977|219973,219976] close[219977,219983|219979,219982] close[219983,219989|219985,219988] close[219989,219995|219991,219994] close[219995,220001|219997,220000] end=220001
```

## parses: tree

```
length 402706871, sha256 b8dbbd3d2f181fb8
Document[0,220001]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,220001] name="pre" name[1,
…
                                                                                                                                                               childNodes: Text[100000,100001] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 220004, sha256 0eeb465fcfa34947
<pre
  ><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><p
…
e></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre>
```

## prints {"mode":"minify"}: code

```
length 220001, sha256 615a4857675bf18f
<pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre>
…
e></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre>
```

## prints {"mode":"copy"}: code

```
length 220001, sha256 615a4857675bf18f
<pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre><pre>
…
e></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre></pre>
```
