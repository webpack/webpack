## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,34|32,33] attr[37,42|44,52|43,44|52,53]" attr[54,57|58,61] attr[62,64|66,66|65,66|66,67]" attr[68,73|-1,-1] open[34,74|35,36] text[74,77] open[77,80|78,79] text[80,83] close[83,87|85,86] text[87,88] end=88
```

## parses: tree

```
Document[0,88]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,77] name="p" name[32,33] content[34,77] startTag[31,34]
        childNodes: Element[34,77] name="b" name[35,36] content[74,77] startTag[34,74]
          attributes[0]: Attribute[37,53] name="class" value="red bold" name[37,42] value[44,52]
          attributes[1]: Attribute[54,61] name="dir" value="rtl" name[54,57] value[58,61]
          attributes[2]: Attribute[62,67] name="id" name[62,64] value[66,66]
          attributes[3]: Attribute[68,73] name="style" name[68,73]
          childNodes: Text[74,77] value="one"
      childNodes[1]: Element[77,88] name="p" name[78,79] content[80,88] startTag[77,80]
        childNodes[0]: Element[0,87] name="b"
          attributes[0]: Attribute[-1,-1] name="class" value="red bold"
          attributes[1]: Attribute[-1,-1] name="dir" value="rtl"
          attributes[2]: Attribute[-1,-1] name="id"
          attributes[3]: Attribute[-1,-1] name="style"
          childNodes: Text[80,83] value="two"
        childNodes[1]: Text[87,88] value="\n"
```

## parses: errors

```
warning[77,80]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><p
  ><b class="red bold" dir="rtl" id="" style>one</b></p
><p><b class="red bold" dir="rtl" id style>two</b>
</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><p><b class="red bold" dir=rtl id style>one</b><p><b class="red bold" dir=rtl id style>two</b>

```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<!doctype html><title>t</title><p><b class="red bold" dir=rtl>one</b><p><b class="red bold" dir=rtl>two</b>

```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><p><b class="red bold" dir=rtl id="" style>one<p>two</b>

```
