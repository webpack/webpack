## tokenizes: tokens

```
open[0,3|1,2] attr[6,11|13,58|12,13|58,59]" attr[60,65|67,112|66,67|112,113]" open[3,114|4,5] text[114,115] open[115,118|116,117] text[118,120] end=120
```

## parses: tree

```
Document[0,120]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,115] name="p" name[1,2] content[3,115] startTag[0,3]
        childNodes: Element[3,115] name="b" name[4,5] content[114,115] startTag[3,114]
          attributes[0]: Attribute[6,59] name="class" value="first second third fourth fifth sixth seventh" name[6,11] value[13,58]
          attributes[1]: Attribute[60,113] name="title" value="first second third fourth fifth sixth seventh" name[60,65] value[67,112]
          childNodes: Text[114,115] value="a"
      childNodes[1]: Element[115,120] name="p" name[116,117] content[118,120] startTag[115,118]
        childNodes: Element[0,0] name="b"
          attributes[0]: Attribute[-1,-1] name="class" value="first second third fourth fifth sixth seventh"
          attributes[1]: Attribute[-1,-1] name="title" value="first second third fourth fifth sixth seventh"
          childNodes: Text[118,120] value="b\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[115,118]:unexpected-end-tag warning[120,120]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p
  ><b
    class="first second third fourth fifth sixth seventh"
    title="first second third fourth fifth sixth seventh"
    >a</b
  ></p
><p
  ><b
    class="first second third fourth fifth sixth seventh"
    title="first second third fourth fifth sixth seventh"
    >b
</b
  ></p
>
```

## prints {"mode":"minify"}: code

```
<p><b class="first second third fourth fifth sixth seventh" title="first second third fourth fifth sixth seventh">a</b><p><b class="first second third fourth fifth sixth seventh" title="first second third fourth fifth sixth seventh">b
</b>
```

## prints {"mode":"copy"}: code

```
<p><b class="first second third fourth fifth sixth seventh" title="first second third fourth fifth sixth seventh">a<p>b

```
