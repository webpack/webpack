## tokenizes: tokens

```
open[0,7|1,6] text[7,9] close[9,17|11,16] open[17,24|18,23] text[24,28] close[28,36|30,35] close[36,43|38,42] open[43,49|44,48] text[49,54] open[54,62|55,61] text[62,64] close[64,73|66,72] open[73,83|74,82] text[83,85] close[85,96|87,95] end=96
```

## parses: tree

```
Document[0,96]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,17] name="title" name[1,6] content[7,9] startTag[0,7] endTag[9,17]
        childNodes: Text[7,9] value="ti"
      childNodes[1]: Element[17,36] name="style" name[18,23] content[24,28] startTag[17,24] endTag[28,36]
        childNodes: Text[24,28] value=".s{}"
    childNodes[1]: Element[43,96] name="body" name[44,48] content[49,96] startTag[43,49]
      childNodes[0]: Text[49,54] value="prose"
      childNodes[1]: Element[54,73] name="script" name[55,61] content[62,64] startTag[54,62] endTag[64,73]
        childNodes: Text[62,64] value="sc"
      childNodes[2]: Element[73,96] name="textarea" name[74,82] content[83,85] startTag[73,83] endTag[85,96]
        childNodes: Text[83,85] value="ta"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<title
  >ti</title
><style
  >.s{}</style
></head><body>prose<script>sc</script><textarea>ta</textarea></body>
```

## prints {"mode":"copy"}: code

```
<title>ti</title><style>.s{}</style></head><body>prose<script>sc</script><textarea>ta</textarea>
```

## prints {"mode":"minify"}: code

```
<title>ti</title><style>.s{}</style></head><body>prose<script>sc</script><textarea>ta</textarea></body>
```
