## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,15] open[15,20|16,19] open[20,35|21,34] open[35,40|36,39] text[40,41] close[41,47|43,46] close[47,63|49,62] close[63,69|65,68] close[69,77|71,76] close[77,83|79,82] end=83
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Text[12,15] value="txt"
        childNodes[1]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
              childNodes: Text[40,41] value="x"
        childNodes[2]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"minify"}: code

```
<div><table>txt<svg><foreignObject><div>x</div></foreignObject></svg></table></div>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Text[12,15] value="txt"
        childNodes[1]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
              childNodes: Text[40,41] value="x"
        childNodes[2]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,83] range=[0,83] startOf:content=5 endOf:name=4 endOf:content=77 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Text[12,15] range=[12,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[15,69] range=[15,69] startOf:content=20 endOf:name=19 endOf:content=63 flag:selfClosing=false rangeOf:name=[16,19] rangeOf:value=null
          Element[20,63] range=[20,63] startOf:content=35 endOf:name=34 endOf:content=63 flag:selfClosing=false rangeOf:name=[21,34] rangeOf:value=null
            Element[35,47] range=[35,47] startOf:content=40 endOf:name=39 endOf:content=41 flag:selfClosing=false rangeOf:name=[36,39] rangeOf:value=null
              Text[40,41] range=[40,41] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[5,77] range=[5,77] startOf:content=12 endOf:name=11 endOf:content=69 flag:selfClosing=false rangeOf:name=[6,11] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
        childNodes[1]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,83] range=[0,83] startOf:content=5 endOf:name=4 endOf:content=77 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Element[15,69] range=[15,69] startOf:content=20 endOf:name=19 endOf:content=63 flag:selfClosing=false rangeOf:name=[16,19] rangeOf:value=null
          Element[20,63] range=[20,63] startOf:content=35 endOf:name=34 endOf:content=63 flag:selfClosing=false rangeOf:name=[21,34] rangeOf:value=null
            Element[35,47] range=[35,47] startOf:content=40 endOf:name=39 endOf:content=41 flag:selfClosing=false rangeOf:name=[36,39] rangeOf:value=null
        Element[5,77] range=[5,77] startOf:content=12 endOf:name=11 endOf:content=69 flag:selfClosing=false rangeOf:name=[6,11] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Text[12,15] value="txt"
        childNodes[1]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
              childNodes: Text[40,41] value="x"
        childNodes[2]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,83] range=[0,83] startOf:content=5 endOf:name=4 endOf:content=77 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Text[12,15] range=[12,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[15,69] range=[15,69] startOf:content=20 endOf:name=19 endOf:content=63 flag:selfClosing=false rangeOf:name=[16,19] rangeOf:value=null
          Element[20,63] range=[20,63] startOf:content=35 endOf:name=34 endOf:content=63 flag:selfClosing=false rangeOf:name=[21,34] rangeOf:value=null
            Element[35,47] range=[35,47] startOf:content=40 endOf:name=39 endOf:content=41 flag:selfClosing=false rangeOf:name=[36,39] rangeOf:value=null
              Text[40,41] range=[40,41] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[5,77] range=[5,77] startOf:content=12 endOf:name=11 endOf:content=69 flag:selfClosing=false rangeOf:name=[6,11] rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Text[12,15] value="txt"
        childNodes[1]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
              childNodes: Text[40,41] value="x"
        childNodes[2]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,83] range=[0,83] startOf:content=5 endOf:name=4 endOf:content=77 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Text[12,15] range=[12,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[15,69] range=[15,69] startOf:content=20 endOf:name=19 endOf:content=63 flag:selfClosing=false rangeOf:name=[16,19] rangeOf:value=null
          Element[20,63] range=[20,63] startOf:content=35 endOf:name=34 endOf:content=63 flag:selfClosing=false rangeOf:name=[21,34] rangeOf:value=null
            Element[35,47] range=[35,47] startOf:content=40 endOf:name=39 endOf:content=41 flag:selfClosing=false rangeOf:name=[36,39] rangeOf:value=null
              Text[40,41] range=[40,41] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[5,77] range=[5,77] startOf:content=12 endOf:name=11 endOf:content=69 flag:selfClosing=false rangeOf:name=[6,11] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
        childNodes[1]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,83] range=[0,83] startOf:content=5 endOf:name=4 endOf:content=77 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Element[15,69] range=[15,69] startOf:content=20 endOf:name=19 endOf:content=63 flag:selfClosing=false rangeOf:name=[16,19] rangeOf:value=null
          Element[20,63] range=[20,63] startOf:content=35 endOf:name=34 endOf:content=63 flag:selfClosing=false rangeOf:name=[21,34] rangeOf:value=null
            Element[35,47] range=[35,47] startOf:content=40 endOf:name=39 endOf:content=41 flag:selfClosing=false rangeOf:name=[36,39] rangeOf:value=null
        Element[5,77] range=[5,77] startOf:content=12 endOf:name=11 endOf:content=69 flag:selfClosing=false rangeOf:name=[6,11] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
        childNodes[1]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,83] range=[0,83] startOf:content=5 endOf:name=4 endOf:content=77 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Element[15,69] range=[15,69] startOf:content=20 endOf:name=19 endOf:content=63 flag:selfClosing=false rangeOf:name=[16,19] rangeOf:value=null
          Element[20,63] range=[20,63] startOf:content=35 endOf:name=34 endOf:content=63 flag:selfClosing=false rangeOf:name=[21,34] rangeOf:value=null
            Element[35,47] range=[35,47] startOf:content=40 endOf:name=39 endOf:content=41 flag:selfClosing=false rangeOf:name=[36,39] rangeOf:value=null
        Element[5,77] range=[5,77] startOf:content=12 endOf:name=11 endOf:content=69 flag:selfClosing=false rangeOf:name=[6,11] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Text[12,15] value="txt"
        childNodes[1]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
              childNodes: Text[40,41] value="x"
        childNodes[2]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,83] range=[0,83] startOf:content=5 endOf:name=4 endOf:content=77 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Text[12,15] range=[12,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[15,69] range=[15,69] startOf:content=20 endOf:name=19 endOf:content=63 flag:selfClosing=false rangeOf:name=[16,19] rangeOf:value=null
          Element[20,63] range=[20,63] startOf:content=35 endOf:name=34 endOf:content=63 flag:selfClosing=false rangeOf:name=[21,34] rangeOf:value=null
            Element[35,47] range=[35,47] startOf:content=40 endOf:name=39 endOf:content=41 flag:selfClosing=false rangeOf:name=[36,39] rangeOf:value=null
              Text[40,41] range=[40,41] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[5,77] range=[5,77] startOf:content=12 endOf:name=11 endOf:content=69 flag:selfClosing=false rangeOf:name=[6,11] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="div" name[1,4] content[5,77] startTag[0,5] endTag[77,83]
        childNodes[0]: Element[15,69] name="svg" svg name[16,19] content[20,63] startTag[15,20] endTag[63,69]
          childNodes: Element[20,63] name="foreignObject" svg name[21,34] content[35,63] startTag[20,35]
            childNodes: Element[35,47] name="div" name[36,39] content[40,41] startTag[35,40] endTag[41,47]
        childNodes[1]: Element[5,77] name="table" name[6,11] content[12,69] startTag[5,12] endTag[69,77]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,15]:unexpected-character-implies-table-voodoo warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[35,40]:unexpected-start-tag-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,47]:unexpected-end-tag-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,83] range=[0,83] startOf:content=5 endOf:name=4 endOf:content=77 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Element[15,69] range=[15,69] startOf:content=20 endOf:name=19 endOf:content=63 flag:selfClosing=false rangeOf:name=[16,19] rangeOf:value=null
          Element[20,63] range=[20,63] startOf:content=35 endOf:name=34 endOf:content=63 flag:selfClosing=false rangeOf:name=[21,34] rangeOf:value=null
            Element[35,47] range=[35,47] startOf:content=40 endOf:name=39 endOf:content=41 flag:selfClosing=false rangeOf:name=[36,39] rangeOf:value=null
        Element[5,77] range=[5,77] startOf:content=12 endOf:name=11 endOf:content=69 flag:selfClosing=false rangeOf:name=[6,11] rangeOf:value=null
```
