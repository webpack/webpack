## tokenizes: tokens

```
open[0,8|1,7] warning[15,16]:unknown-named-character-reference warning[16,17]:unexpected-character-in-unquoted-attribute-value attr[11,12|13,17] attr[18,20|23,25] open[8,26|9,10] open[26,34|27,33] warning[35,35]:eof-before-tag-name text[34,35] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,26] name="button" name[1,7] content[8,26] startTag[0,8]
        childNodes: Element[8,26] name="a" name[9,10] content[26,26] startTag[8,26]
          attributes[0]: Attribute[11,17] name="a" value="&0;'" name[11,12] value[13,17]
          attributes[1]: Attribute[18,25] name="aa" value="aa" name[18,20] value[23,25]
      childNodes[1]: Element[0,0] name="a"
        attributes[0]: Attribute[-1,-1] name="a" value="&0;'"
        attributes[1]: Attribute[-1,-1] name="aa" value="aa"
        childNodes: Element[26,35] name="button" name[27,33] content[34,35] startTag[26,34]
          childNodes: Text[34,35] value="<"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,16]:unknown-named-character-reference warning[16,17]:unexpected-character-in-unquoted-attribute-value warning[26,34]:unexpected-start-tag-implies-end-tag warning[35,35]:eof-before-tag-name warning[35,35]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button
  ><a a=&0;' aa = aa></a></button
><a a="&0;'" aa="aa"><button>&lt;</button></a>
```

## prints {"mode":"minify"}: code

```
<button><a a=&0;' aa=aa></a></button><a a="&0;'" aa=aa><button><</button></a>
```

## prints {"mode":"copy"}: code

```
<button><a a=&0;' aa = aa><button><
```
