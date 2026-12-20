## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,28] close[28,36|30,35] text[36,37] open[37,45|38,44] text[45,69] close[69,78|71,77] text[78,79] open[79,84|80,83] open[84,92|85,91] text[92,136] close[136,145|138,144] open[145,153|146,152] text[153,199] close[199,208|201,207] open[208,216|209,215] text[216,243] close[243,252|245,251] close[252,258|254,257] text[258,259] open[259,267|260,266] text[267,293] close[293,302|295,301] text[302,303] end=303
```

## parses: tree

```
Document[0,303]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,36] name="title" name[17,22] content[23,28] startTag[16,23] endTag[28,36]
        childNodes: Text[23,28] value="Order"
      childNodes[1]: Text[36,37] value="\n"
      childNodes[2]: Element[37,78] name="script" name[38,44] content[45,69] startTag[37,45] endTag[69,78]
        childNodes: Text[45,69] value="window.order = [\"page\"];"
      childNodes[3]: Text[78,79] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[79,258] name="svg" svg name[80,83] content[84,252] startTag[79,84] endTag[252,258]
        childNodes[0]: Element[84,145] name="script" svg name[85,91] content[92,136] startTag[84,92] endTag[136,145]
          childNodes[0]: Comment[92,107] value=" a note "
          childNodes[1]: Text[107,136] value="window.order.push(\"comment\");"
        childNodes[1]: Element[145,208] name="script" svg name[146,152] content[153,199] startTag[145,153] endTag[199,208]
          childNodes[0]: Text[153,182] value="window.order.push(\"element\");"
          childNodes[1]: Element[182,199] name="g" svg name[183,184] content[195,195] startTag[182,195] endTag[195,199]
            attributes: Attribute[185,194] name="id" value="kept" name[185,187] value[189,193]
        childNodes[2]: Element[208,252] name="script" svg name[209,215] content[216,243] startTag[208,216] endTag[243,252]
          childNodes: Text[216,243] value="window.order.push(\"plain\");"
      childNodes[1]: Text[258,259] value="\n"
      childNodes[2]: Element[259,302] name="script" name[260,266] content[267,293] startTag[259,267] endTag[293,302]
        childNodes: Text[267,293] value="window.order.push(\"last\");"
      childNodes[3]: Text[302,303] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<title>Order</title>
<script>window.order = ["page"];</script>
<svg
  ><script><!-- a note -->window.order.push("comment");</script
  ><script>window.order.push("element");<g id="kept"></g></script
  ><script>window.order.push("plain");</script></svg
>
<script>window.order.push("last");</script>

```

## prints {"mode":"minify"}: code

```
<!doctype html><title>Order</title><script>window.order = ["page"];</script><svg><script>window.order.push("comment");</script><script>window.order.push("element");<g id=kept></g></script><script>window.order.push("plain");</script></svg>
<script>window.order.push("last");</script>

```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<title>Order</title>
<script>window.order = ["page"];</script>
<svg><script><!-- a note -->window.order.push("comment");</script><script>window.order.push("element");<g id="kept"></g></script><script>window.order.push("plain");</script></svg>
<script>window.order.push("last");</script>

```
