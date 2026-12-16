## tokenizes: tokens

```
attr[8,12|14,33|13,14|33,34]" open[0,35|1,7] text[35,57] close[57,66|59,65] text[66,67] attr[75,79|81,97|80,81|97,98]" open[67,99|68,74] text[99,121] close[121,130|123,129] text[130,131] attr[139,143|145,154|144,145|154,155]" open[131,156|132,138] text[156,178] close[178,187|180,186] text[187,188] attr[196,200|202,220|201,202|220,221]" open[188,222|189,195] text[222,244] close[244,253|246,252] attr[261,265|267,274|266,267|274,275]" open[253,276|254,260] text[276,299] close[299,308|301,307] text[308,309] attr[317,321|323,332|322,323|332,333]" open[309,334|310,316] text[334,365] close[365,374|367,373] text[374,376] attr[386,391|393,393|392,393|393,394]" attr[397,399|401,401|400,401|401,402]" attr[405,408|410,466|409,410|466,467]" open[376,469|377,383] close[469,478|471,477] open[478,486|479,485] close[486,495|488,494] text[495,497] comment[497,511|501,508|497,501]<!-- text[511,512] attr[520,524|526,534|525,526|534,535]" open[512,536|513,519] text[536,567] close[567,576|569,575] text[576,578] attr[586,590|592,599|591,592|599,600]" open[578,601|579,585] text[601,602] close[602,611|604,610] text[611,613] attr[621,625|627,643|626,627|643,644]" open[613,645|614,620] text[645,731] close[731,740|733,739] text[740,741] end=741
```

## parses: tree

```
Document[0,741]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,66] name="script" name[1,7] content[35,57] startTag[0,35] endTag[57,66]
        attributes: Attribute[8,34] name="type" value="application/ld+json" name[8,12] value[14,33]
        childNodes: Text[35,57] value="\n  {   \"json\": true }\n"
      childNodes[1]: Text[66,67] value="\n"
      childNodes[2]: Element[67,130] name="script" name[68,74] content[99,121] startTag[67,99] endTag[121,130]
        attributes: Attribute[75,98] name="type" value="application/json" name[75,79] value[81,97]
        childNodes: Text[99,121] value="\n  {   \"json\":true  }\n"
      childNodes[3]: Text[130,131] value="\n"
      childNodes[4]: Element[131,187] name="script" name[132,138] content[156,178] startTag[131,156] endTag[178,187]
        attributes: Attribute[139,155] name="type" value="importmap" name[139,143] value[145,154]
        childNodes: Text[156,178] value="\n  {   \"json\":true  }\n"
      childNodes[5]: Text[187,188] value="\n"
      childNodes[6]: Element[188,253] name="script" name[189,195] content[222,244] startTag[188,222] endTag[244,253]
        attributes: Attribute[196,221] name="type" value="systemjs-importmap" name[196,200] value[202,220]
        childNodes: Text[222,244] value="\n  {   \"json\":true  }\n"
      childNodes[7]: Element[253,308] name="script" name[254,260] content[276,299] startTag[253,276] endTag[299,308]
        attributes: Attribute[261,275] name="type" value="invalid" name[261,265] value[267,274]
        childNodes: Text[276,299] value="\n  {   \"json\":false  }\n"
      childNodes[8]: Text[308,309] value="\n"
      childNodes[9]: Element[309,374] name="script" name[310,316] content[334,365] startTag[309,334] endTag[365,374]
        attributes: Attribute[317,333] name="type" value="text/html" name[317,321] value[323,332]
        childNodes: Text[334,365] value="\n  <div>\n  <p>foo</p>\n  </div>\n"
      childNodes[10]: Text[374,376] value="\n\n"
      childNodes[11]: Element[376,478] name="script" name[377,383] content[469,469] startTag[376,469] endTag[469,478]
        attributes[0]: Attribute[386,394] name="async" name[386,391] value[393,393]
        attributes[1]: Attribute[397,402] name="id" name[397,399] value[401,401]
        attributes[2]: Attribute[405,467] name="src" value="/_next/static/development/pages/_app.js?ts=1565732195968" name[405,408] value[410,466]
      childNodes[12]: Element[478,495] name="script" name[479,485] content[486,486] startTag[478,486] endTag[486,495]
      childNodes[13]: Text[495,497] value="\n\n"
      childNodes[14]: Comment[497,511] value=" #8147 "
      childNodes[15]: Text[511,512] value="\n"
      childNodes[16]: Element[512,576] name="script" name[513,519] content[536,567] startTag[512,536] endTag[567,576]
        attributes: Attribute[520,535] name="lang" value="vbscript" name[520,524] value[526,534]
        childNodes: Text[536,567] value="\nFunction hello()\nEnd Function\n"
      childNodes[17]: Text[576,578] value="\n\n"
      childNodes[18]: Element[578,611] name="script" name[579,585] content[601,602] startTag[578,601] endTag[602,611]
        attributes: Attribute[586,600] name="lang" value="unknown" name[586,590] value[592,599]
        childNodes: Text[601,602] value="\n"
      childNodes[19]: Text[611,613] value="\n\n"
      childNodes[20]: Element[613,740] name="script" name[614,620] content[645,731] startTag[613,645] endTag[731,740]
        attributes: Attribute[621,644] name="type" value="speculationrules" name[621,625] value[627,643]
        childNodes: Text[645,731] value="\n  {\n   \"prerender\": [\n  {\"source\": \"list\", \"urls\": [\"https://a.test/foo\"]}\n  ]\n  }\n  "
      childNodes[21]: Text[740,741] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/ld+json">
  {   "json": true }
</script>
<script type="application/json">
  {   "json":true  }
</script>
<script type="importmap">
  {   "json":true  }
</script>
<script type="systemjs-importmap">
  {   "json":true  }
</script><script type="invalid">
  {   "json":false  }
</script>
<script type="text/html">
  <div>
  <p>foo</p>
  </div>
</script>

<script
  async=""
  id=""
  src="/_next/static/development/pages/_app.js?ts=1565732195968"
></script><script></script>

<!-- #8147 -->
<script lang="vbscript">
Function hello()
End Function
</script>

<script lang="unknown">
</script>

<script type="speculationrules">
  {
   "prerender": [
  {"source": "list", "urls": ["https://a.test/foo"]}
  ]
  }
  </script>

```

## prints {"mode":"minify"}: code

```
<script type=application/ld+json>
  {   "json": true }
</script><script type=application/json>
  {   "json":true  }
</script><script type=importmap>
  {   "json":true  }
</script><script type=systemjs-importmap>
  {   "json":true  }
</script><script type=invalid>
  {   "json":false  }
</script><script type=text/html>
  <div>
  <p>foo</p>
  </div>
</script><script async id src="/_next/static/development/pages/_app.js?ts=1565732195968"></script><script></script><!-- #8147 --><script lang=vbscript>
Function hello()
End Function
</script><script lang=unknown>
</script><script type=speculationrules>
  {
   "prerender": [
  {"source": "list", "urls": ["https://a.test/foo"]}
  ]
  }
  </script>
```

## prints {"mode":"copy"}: code

```
<script type="application/ld+json">
  {   "json": true }
</script>
<script type="application/json">
  {   "json":true  }
</script>
<script type="importmap">
  {   "json":true  }
</script>
<script type="systemjs-importmap">
  {   "json":true  }
</script><script type="invalid">
  {   "json":false  }
</script>
<script type="text/html">
  <div>
  <p>foo</p>
  </div>
</script>

<script
  async=""
  id=""
  src="/_next/static/development/pages/_app.js?ts=1565732195968"
></script><script></script>

<!-- #8147 -->
<script lang="vbscript">
Function hello()
End Function
</script>

<script lang="unknown">
</script>

<script type="speculationrules">
  {
   "prerender": [
  {"source": "list", "urls": ["https://a.test/foo"]}
  ]
  }
  </script>

```
