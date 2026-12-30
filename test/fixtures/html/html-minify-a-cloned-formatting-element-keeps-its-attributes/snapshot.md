## tokenizes: tokens

```
attr[3,11|12,14] attr[15,20|21,22] open[0,23|1,2] open[23,26|24,25] close[26,30|28,29] text[30,31] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,23] name="u" name[1,2] content[23,23] startTag[0,23]
        attributes[0]: Attribute[3,14] name="tabindex" value="00" name[3,11] value[12,14]
        attributes[1]: Attribute[15,22] name="class" value="a" name[15,20] value[21,22]
      childNodes[1]: Element[23,31] name="p" name[24,25] content[26,31] startTag[23,26]
        childNodes[0]: Element[0,30] name="u"
          attributes[0]: Attribute[-1,-1] name="tabindex" value="00"
          attributes[1]: Attribute[-1,-1] name="class" value="a"
        childNodes[1]: Text[30,31] value="\n"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag warning[26,30]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<u tabindex="00" class="a"></u><p><u tabindex="00" class="a"></u>
</p>
```

## prints {"mode":"minify"}: code

```
<u tabindex=0 class=a></u><p><u tabindex=0 class=a></u>

```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<u tabindex=0 class=a></u><p><u tabindex=0 class=a></u>

```

## prints {"mode":"copy"}: code

```
<u tabindex=00 class=a><p></u>

```
