## tokenizes: tokens

```
attr[7,10|12,12|11,12|12,13]' attr[14,16|18,18|17,18|18,19]' open[0,20|1,6] close[20,28|22,27] attr[31,34|36,36|35,36|36,37]' attr[38,42|43,44] open[28,45|29,30] text[45,46] close[46,50|48,49] attr[56,59|-1,-1] open[50,60|51,55] attr[68,71|73,73|72,73|73,74]' open[60,75|61,67] close[75,84|77,83] end=84
```

## parses: tree

```
Document[0,84]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,28] name="x-foo" name[1,6] content[20,20] startTag[0,20] endTag[20,28]
        attributes[0]: Attribute[7,13] name="rel" name[7,10] value[12,12]
        attributes[1]: Attribute[14,19] name="id" name[14,16] value[18,18]
      childNodes[1]: Element[28,50] name="a" name[29,30] content[45,46] startTag[28,45] endTag[46,50]
        attributes[0]: Attribute[31,37] name="rel" name[31,34] value[36,36]
        attributes[1]: Attribute[38,44] name="href" value="x" name[38,42] value[43,44]
        childNodes: Text[45,46] value="t"
      childNodes[2]: Element[50,60] name="link" selfClosing name[51,55] content[60,60] startTag[50,60]
        attributes: Attribute[56,59] name="rel" name[56,59]
      childNodes[3]: Element[60,84] name="output" name[61,67] content[75,75] startTag[60,75] endTag[75,84]
        attributes: Attribute[68,74] name="for" name[68,71] value[73,73]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<x-foo rel="" id=""></x-foo><a rel="" href="x">t</a><link rel /><output
  for=""
></output>
```

## prints {"mode":"minify"}: code

```
<x-foo rel id></x-foo><a rel href=x>t</a><link rel><output for></output>
```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<x-foo rel></x-foo><a href=x>t</a><link><output></output>
```

## prints {"mode":"copy"}: code

```
<x-foo rel='' id=''></x-foo><a rel='' href=x>t</a><link rel><output for=''></output>
```
