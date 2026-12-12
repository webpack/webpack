## tokenizes: tokens

```
attr[5,16|18,22|17,18|22,23]" attr[24,29|31,102|30,31|102,103]" open[0,104|1,4] text[104,105] close[105,111|107,110] text[111,112] end=112
```

## parses: tree

```
Document[0,112]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,111] name="div" name[1,4] content[104,105] startTag[0,104] endTag[105,111]
        attributes[0]: Attribute[5,23] name="aria-hidden" value="true" name[5,16] value[18,22]
        attributes[1]: Attribute[24,103] name="class" value="border rounded-1 flex-shrink-0 bg-gray px-1 loooooooooooooooooooooooong" name[24,29] value[31,102]
        childNodes: Text[104,105] value="\n"
      childNodes[1]: Text[111,112] value="\n"
```

## parses: errors

```
warning[0,104]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div
  aria-hidden="true"
  class="border rounded-1 flex-shrink-0 bg-gray px-1 loooooooooooooooooooooooong"
>
</div>

```

## prints {"mode":"minify"}: code

```
<div aria-hidden=true class="border rounded-1 flex-shrink-0 bg-gray px-1 loooooooooooooooooooooooong">
</div>

```

## prints {"mode":"copy"}: code

```
<div aria-hidden="true" class="border rounded-1 flex-shrink-0 bg-gray px-1 loooooooooooooooooooooooong">
</div>

```
