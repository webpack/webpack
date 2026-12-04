## tokenizes: tokens

```
attr[7,13|15,24|14,15|24,25]" open[0,26|1,6] close[26,34|28,33] end=34
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="video" name[1,6] content[26,26] startTag[0,26] endTag[26,34]
        attributes: Attribute[7,25] name="poster" value="  p.png  " name[7,13] value[15,24]
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<video poster=p.png></video>
```

## prints {"mode":"minify","transforms":{"normalizeUrlAttributes":false}}: code

```
<video poster="  p.png  "></video>
```
