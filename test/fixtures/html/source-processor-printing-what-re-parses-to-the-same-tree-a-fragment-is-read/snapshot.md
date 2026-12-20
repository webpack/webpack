## tokenizes: tokens

```
open[0,6|1,4|4,5]/ open[6,14|7,13] open[14,20|15,19] attr[27,31|32,38] open[20,39|21,26] attr[42,47|48,49] open[39,50|40,41] open[50,57|51,55|55,56]/ open[57,66|58,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,6] name="svg" svg selfClosing name[1,4] content[6,6] startTag[0,6]
      childNodes[1]: Element[6,20] name="select" name[7,13] content[14,20] startTag[6,14]
        childNodes: Element[14,20] name="ruby" name[15,19] content[20,20] startTag[14,20]
      childNodes[2]: Element[20,39] name="input" selfClosing name[21,26] content[39,39] startTag[20,39]
        attributes: Attribute[27,38] name="type" value="hidden" name[27,31] value[32,38]
      childNodes[3]: Element[39,66] name="p" name[40,41] content[50,66] startTag[39,50]
        attributes: Attribute[42,49] name="class" value="x" name[42,47] value[48,49]
        childNodes[0]: Element[50,57] name="math" mathml selfClosing name[51,55] content[57,57] startTag[50,57]
        childNodes[1]: Element[57,66] name="noembed" name[58,65] content[66,66] startTag[57,66]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[20,39]:unexpected-input-in-select warning[66,66]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<svg /><select><ruby></ruby></select><input type="hidden" /><p class="x"
  ><math /><noembed></noembed></p
>
```

## prints {"mode":"minify"}: code

```
<svg/><select><ruby></ruby></select><input type=hidden><p class=x><math/><noembed></noembed>
```

## prints {"mode":"beautify","fragmentContext":"select"}: code

```
<svg/><select><ruby><input type=hidden><p class=x><math/><noembed>
```

## prints {"mode":"minify","fragmentContext":"select"}: code

```
<svg/><select><ruby><input type=hidden><p class=x><math/><noembed>
```

## prints {"mode":"copy"}: code

```
<svg/><select><ruby><input type=hidden><p class=x><math/><noembed>
```

## parses {"options":{"fragmentContext":"select","scripting":true}}: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,6] name="svg" svg selfClosing name[1,4] content[6,6] startTag[0,6]
    childNodes[1]: Element[6,20] name="select" name[7,13] content[14,20] startTag[6,14]
      childNodes: Element[14,20] name="ruby" name[15,19] content[20,20] startTag[14,20]
    childNodes[2]: Element[20,39] name="input" selfClosing name[21,26] content[39,39] startTag[20,39]
      attributes: Attribute[27,38] name="type" value="hidden" name[27,31] value[32,38]
    childNodes[3]: Element[39,66] name="p" name[40,41] content[50,66] startTag[39,50]
      attributes: Attribute[42,49] name="class" value="x" name[42,47] value[48,49]
      childNodes[0]: Element[50,57] name="math" mathml selfClosing name[51,55] content[57,57] startTag[50,57]
      childNodes[1]: Element[57,66] name="noembed" name[58,65] content[66,66] startTag[57,66]
```

## parses {"options":{"fragmentContext":"select","scripting":true}}: errors

```
warning[20,39]:unexpected-input-in-select warning[66,66]:expected-named-closing-tag-but-got-eof
```
