## tokenizes: tokens

```
attr[6,13|15,26|14,15|26,27]" open[0,28|1,5] attr[37,43|45,49|44,45|49,50]" open[28,52|29,36|50,51]/ close[52,59|54,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes: Element[0,59] name="feed" name[1,5] content[28,52] startTag[0,28] endTag[52,59]
    attributes: Attribute[6,27] name="xmlns:x" value="urn:example" name[6,13] value[15,26]
    childNodes: Element[28,52] name="x:entry" selfClosing name[29,36] content[52,52] startTag[28,52]
      attributes: Attribute[37,50] name="x:kind" value="test" name[37,43] value[45,49]
```

## prints {"xml":true,"mode":"minify"}: code

```
<feed xmlns:x="urn:example"><x:entry x:kind="test"/></feed>
```
