## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] open[7,16|8,14|14,15]/ open[16,19|17,18] close[19,23|21,22] open[23,36|24,34|34,35]/ open[36,39|37,38] close[39,43|41,42] open[43,48|44,46|46,47]/ text[48,49] end=49
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="b" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,49] name="mglyph" name[8,14] content[16,49] startTag[7,16]
        childNodes[0]: Element[16,23] name="i" name[17,18] content[19,19] startTag[16,19] endTag[19,23]
        childNodes[1]: Element[23,49] name="malignmark" name[24,34] content[36,49] startTag[23,36]
          childNodes[0]: Element[36,43] name="u" name[37,38] content[39,39] startTag[36,39] endTag[39,43]
          childNodes[1]: Element[43,49] name="ms" name[44,46] content[48,49] startTag[43,48]
            childNodes: Text[48,49] value="X"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[7,16]:non-void-html-element-start-tag-with-trailing-solidus warning[23,36]:non-void-html-element-start-tag-with-trailing-solidus warning[43,48]:non-void-html-element-start-tag-with-trailing-solidus warning[49,49]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b></b><mglyph><i></i><malignmark><u></u><ms>X</ms></malignmark></mglyph>
```

## parses {"options":{"fragmentContext":"math ms"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,7] name="b" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
    childNodes[1]: Element[7,16] name="mglyph" mathml name[8,14] content[16,16] startTag[7,16]
    childNodes[2]: Element[16,23] name="i" name[17,18] content[19,19] startTag[16,19] endTag[19,23]
    childNodes[3]: Element[23,36] name="malignmark" mathml name[24,34] content[36,36] startTag[23,36]
    childNodes[4]: Element[36,43] name="u" name[37,38] content[39,39] startTag[36,39] endTag[39,43]
    childNodes[5]: Element[43,49] name="ms" name[44,46] content[48,49] startTag[43,48]
      childNodes: Text[48,49] value="X"
```

## parses {"options":{"fragmentContext":"math ms"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[43,48]:non-void-html-element-start-tag-with-trailing-solidus warning[49,49]:expected-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"math ms"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes[0]: Element[0,7] name=\"b\" name[1,2] content[3,3] startTag[0,3] endTag[3,7]\nchildNodes[1]: Element[7,16] name=\"mglyph\" mathml name[8,14] content[16,16] startTag[7,16]\nchildNodes[2]: Element[16,23] name=\"i\" name[17,18] content[19,19] startTag[16,19] endTag[19,23]\nchildNodes[3]: Element[23,36] name=\"malignmark\" mathml name[24,34] content[36,36] startTag[23,36]\nchildNodes[4]: Element[36,43] name=\"u\" name[37,38] content[39,39] startTag[36,39] endTag[39,43]\nchildNodes[5]: Element[43,49] name=\"ms\" name[44,46] content[48,49] startTag[43,48]\n  childNodes: Text[48,49] value=\"X\""]}
```
