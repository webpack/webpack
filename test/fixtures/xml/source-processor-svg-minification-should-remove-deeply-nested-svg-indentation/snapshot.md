## tokenizes: tokens

```
length 568924, sha256 3405cbe8ddd6d528
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] open[41,44|42,43] text[44,46] open[46,49|47,48] text[49,51] open[51,54|52,53] text[54,56] open[56,59|57,58] text[59,61] open[61,64|62,63] text[
…
60025,60026] close[60026,60030|60028,60029] text[60030,60031] close[60031,60035|60033,60034] text[60035,60036] close[60036,60040|60038,60039] text[60040,60041] close[60041,60047|60043,60046] end=60047
```

## parses: tree

```
length 109338700, sha256 20287a1eff1bebbd
Document[0,60047]
  childNodes: Element[0,60047] name="svg" name[1,4] content[40,60041] startTag[0,40] endTag[60041,60047]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/sv
…
       childNodes[2]: Text[60025,60026] value="\n"
        childNodes[2]: Text[60030,60031] value="\n"
      childNodes[2]: Text[60035,60036] value="\n"
    childNodes[2]: Text[60040,60041] value="\n"
```

## prints {"mode":"beautify"}: code

```
length 60047, sha256 11c91f294403296e
<svg xmlns="http://www.w3.org/2000/svg">
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
<g> 
…
/g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
length 42043, sha256 a214f3156dc26fb9
<svg xmlns="http://www.w3.org/2000/svg"><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><
…
g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></svg>
```
