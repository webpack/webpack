## tokenizes: tokens

```
attr[3,4|-1,-1] attr[5,10|11,12] open[0,13|1,2] attr[16,21|23,24|22,23|24,25]" open[13,26|14,15] attr[29,34|36,37|35,36|37,38]' warning[38,39]:missing-whitespace-between-attributes attr[38,39|-1,-1] open[26,40|27,28] attr[43,48|50,51|49,50|51,52]' open[40,53|41,42] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,26] name="a" name[1,2] content[13,26] startTag[0,13]
        attributes[0]: Attribute[3,4] name="a" name[3,4]
        attributes[1]: Attribute[5,12] name="style" value="%" name[5,10] value[11,12]
      childNodes[1]: Element[13,40] name="a" name[14,15] content[26,40] startTag[13,26]
        attributes: Attribute[16,25] name="style" value=";" name[16,21] value[23,24]
      childNodes[2]: Element[26,53] name="a" name[27,28] content[40,53] startTag[26,40]
        attributes[0]: Attribute[29,38] name="style" value="a" name[29,34] value[36,37]
        attributes[1]: Attribute[38,39] name="a" name[38,39]
      childNodes[3]: Element[40,53] name="a" name[41,42] content[53,53] startTag[40,53]
        attributes: Attribute[43,52] name="style" value=";" name[43,48] value[50,51]
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag warning[13,26]:unexpected-start-tag-implies-end-tag warning[38,39]:missing-whitespace-between-attributes warning[26,40]:unexpected-start-tag-implies-end-tag warning[40,53]:unexpected-start-tag-implies-end-tag warning[53,53]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a a style="%"></a><a style=";"></a><a style='a'a></a><a style=";"></a>
```

## prints {"mode":"minify"}: code

```
<a a style=%></a><a style=;></a><a style=a a></a><a style=;></a>
```

## prints {"mode":"copy"}: code

```
<a a style=%><a style=";"><a style='a'a><a
style=';'>
```
