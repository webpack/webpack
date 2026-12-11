## tokenizes: tokens

```
attr[8,12|14,29|13,14|29,30]" open[0,31|1,7] text[31,77] close[77,86|79,85] text[86,87] attr[95,99|101,123|100,101|123,124]" open[87,125|88,94] text[125,171] close[171,180|173,179] text[180,181] open[181,189|182,188] text[189,235] close[235,244|237,243] text[244,245] attr[253,257|259,269|258,259|269,270]" open[245,271|246,252] text[271,334] close[334,343|336,342] text[343,344] attr[352,356|358,366|357,358|366,367]" open[344,368|345,351] text[368,431] close[431,440|433,439] text[440,442] attr[450,454|456,462|455,456|462,463]" open[442,464|443,449] text[464,552] close[552,561|554,560] text[561,562] end=562
```

## parses: tree

```
Document[0,562]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,86] name="script" name[1,7] content[31,77] startTag[0,31] endTag[77,86]
        attributes: Attribute[8,30] name="type" value="text/javascript" name[8,12] value[14,29]
        childNodes: Text[31,77] value="\n  var message = \"Alert!\";\n\n  alert(message);\n"
      childNodes[1]: Text[86,87] value="\n"
      childNodes[2]: Element[87,180] name="script" name[88,94] content[125,171] startTag[87,125] endTag[171,180]
        attributes: Attribute[95,124] name="type" value="application/javascript" name[95,99] value[101,123]
        childNodes: Text[125,171] value="\n  var message = \"Alert!\";\n\n  alert(message);\n"
      childNodes[3]: Text[180,181] value="\n"
      childNodes[4]: Element[181,244] name="script" name[182,188] content[189,235] startTag[181,189] endTag[235,244]
        childNodes: Text[189,235] value="\n  var message = \"Alert!\";\n\n  alert(message);\n"
      childNodes[5]: Text[244,245] value="\n"
      childNodes[6]: Element[245,343] name="script" name[246,252] content[271,334] startTag[245,271] endTag[334,343]
        attributes: Attribute[253,270] name="type" value="text/babel" name[253,257] value[259,269]
        childNodes: Text[271,334] value="\n            const    someJS    =   'this should be formatted'\n"
      childNodes[7]: Text[343,344] value="\n"
      childNodes[8]: Element[344,440] name="script" name[345,351] content[368,431] startTag[344,368] endTag[431,440]
        attributes: Attribute[352,367] name="type" value="text/jsx" name[352,356] value[358,366]
        childNodes: Text[368,431] value="\n            const    someJS    =   'this should be formatted'\n"
      childNodes[9]: Text[440,442] value="\n\n"
      childNodes[10]: Element[442,561] name="script" name[443,449] content[464,552] startTag[442,464] endTag[552,561]
        attributes: Attribute[450,463] name="type" value="module" name[450,454] value[456,462]
        childNodes: Text[464,552] value="\n      import lib from './lib.js';\n  \n        function myFunction() { return 'foo'; }\n  "
      childNodes[11]: Text[561,562] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text/javascript">
  var message = "Alert!";

  alert(message);
</script>
<script type="application/javascript">
  var message = "Alert!";

  alert(message);
</script>
<script>
  var message = "Alert!";

  alert(message);
</script>
<script type="text/babel">
            const    someJS    =   'this should be formatted'
</script>
<script type="text/jsx">
            const    someJS    =   'this should be formatted'
</script>

<script type="module">
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }
  </script>

```

## prints {"mode":"minify"}: code

```
<script type=text/javascript>
  var message = "Alert!";

  alert(message);
</script><script type=application/javascript>
  var message = "Alert!";

  alert(message);
</script><script>
  var message = "Alert!";

  alert(message);
</script><script type=text/babel>
            const    someJS    =   'this should be formatted'
</script><script type=text/jsx>
            const    someJS    =   'this should be formatted'
</script><script type=module>
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }
  </script>
```
