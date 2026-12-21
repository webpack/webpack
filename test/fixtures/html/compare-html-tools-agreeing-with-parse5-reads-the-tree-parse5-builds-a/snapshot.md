## tokenizes: tokens

```
text[0,1] doctype[1,16|11,15|-1,-1|-1,-1] open[16,22|17,21] open[22,28|23,27] close[28,35|30,34] open[35,41|36,40] attr[44,46|48,49|47,48|49,50]" open[41,51|42,43] text[51,52] comment[52,60|53,59|52,53]< comment[60,68|64,65|60,64]<!-- close[68,72|70,71] open[72,82|73,81] text[82,83] close[83,94|85,93] open[94,99|95,98] attr[104,114|116,118|115,116|118,119]" open[99,121|100,103|119,120]/ close[121,127|123,126] close[127,134|129,133] close[134,141|136,140] end=141
```

## parses: tree

```
Document[0,141]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="﻿"
      childNodes[1]: Element[41,72] name="p" name[42,43] content[51,68] startTag[41,51] endTag[68,72]
        attributes: Attribute[44,50] name="id" value="a" name[44,46] value[48,49]
        childNodes[0]: Text[51,52] value="x"
        childNodes[1]: ProcessingInstruction[52,60] name="pi" value="y"
        childNodes[2]: Comment[60,68] value="c"
      childNodes[2]: Element[72,94] name="template" name[73,81] content[82,83] startTag[72,82] endTag[83,94]
        content: DocumentFragment[0,0]
          childNodes: Text[82,83] value="t"
      childNodes[3]: Element[94,127] name="svg" svg name[95,98] content[99,121] startTag[94,99] endTag[121,127]
        childNodes: Element[99,121] name="use" svg selfClosing name[100,103] content[121,121] startTag[99,121]
          attributes: Attribute[104,119] name="xlink:href" value="#i" name[104,114] value[116,118]
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,16]:unexpected-doctype warning[16,22]:non-html-root warning[22,28]:unexpected-start-tag-ignored warning[28,35]:unexpected-end-tag warning[35,41]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
﻿<!doctype html><html
  ><head></head
  ><body
    ><p id="a">x<?pi y?><!--c--></p
    ><template>t</template
    ><svg><use xlink:href="#i" /></svg></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
﻿<!doctype html><head></head><body><p id=a>x<?pi y?></p><template>t</template><svg><use xlink:href=#i /></svg></body></html>
```

## prints {"mode":"copy"}: code

```
﻿<!doctype html><html><head></head><body><p id="a">x<?pi y?><!--c--></p><template>t</template><svg><use xlink:href="#i"/></svg></body></html>
```
