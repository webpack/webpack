## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,31|28,30] open[31,35|32,34] open[35,41|36,40] open[41,45|42,44] close[45,52|47,51] open[52,56|53,55] close[56,61|58,60] open[61,69|62,68] open[69,74|70,73] text[74,90] close[90,96|92,95] end=96
```

## parses: tree

```
Document[0,96]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,96] name="body" name[16,20] content[21,96] startTag[15,21]
      childNodes: Element[21,96] name="math" mathml name[22,26] content[27,96] startTag[21,27]
        childNodes: Element[27,96] name="mi" mathml name[28,30] content[31,96] startTag[27,31]
          childNodes: Element[31,96] name="h2" name[32,34] content[35,96] startTag[31,35]
            childNodes[0]: Element[35,41] name="form" name[36,40] content[41,41] startTag[35,41]
              childNodes: Element[41,52] name="h2" name[42,44] content[45,52] startTag[41,45]
            childNodes[1]: Element[52,61] name="h2" name[53,55] content[56,56] startTag[52,56] endTag[56,61]
            childNodes[2]: Element[61,96] name="mglyph" name[62,68] content[69,96] startTag[61,69]
              childNodes: Element[69,96] name="xmp" name[70,73] content[74,90] startTag[69,74] endTag[90,96]
                childNodes: Text[74,90] value="&lt;b data-x&gt;"
```

## parses: errors

```
warning[45,52]:end-tag-too-early-ignored warning[52,56]:unexpected-start-tag warning[96,96]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><body
  ><math><mi><h2><form><h2></form><h2></h2><mglyph><xmp>&lt;b data-x&gt;</xmp>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><math><mi><h2><form><h2></form><h2></h2><mglyph><xmp>&lt;b data-x&gt;</xmp>
```

## prints {"mode":"copy"}: code

```
<!doctype html><body><math><mi><h2><form><h2></form><h2></h2><mglyph><xmp>&lt;b data-x&gt;</xmp>
```
