## tokenizes: tokens

```
open[0,7|1,6] text[7,16] close[16,24|18,23] attr[27,32|34,72|33,34|72,73]" open[24,74|25,26] text[74,104] close[104,108|106,107] text[108,109] end=109
```

## parses: tree

```
Document[0,109]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,24] name="title" name[1,6] content[7,16] startTag[0,7] endTag[16,24]
        childNodes: Text[7,16] value="A & B"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[24,108] name="p" name[25,26] content[74,104] startTag[24,74] endTag[104,108]
        attributes: Attribute[27,73] name="title" value="a&b c\nd \"e\" 'f'" name[27,32] value[34,72]
        childNodes: Text[74,104] value="{{a}} {{b}} < ${c}"
      childNodes[1]: Text[108,109] value="\n"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<title>A &amp; B</title><p title="a&amp;b&nbsp;c&#10;d &quot;e&quot; 'f'"
  >{{a}} &#123;{b}} &lt; &#36;{c}</p
>

```

## prints {"mode":"minify"}: code

```
<title>A & B</title><p title='a&b c
d "e" &#39;f&#39;'>{{a}} &#123;{b}} &lt; &#36;{c}</p>

```

## prints {"mode":"copy"}: code

```
<title>A &amp; B</title><p title="a&amp;b&nbsp;c&#10;d &quot;e&quot; 'f'">{{a}} &#123;{b}} &lt; &#36;{c}</p>

```
