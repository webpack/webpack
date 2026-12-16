## tokenizes: tokens

```
attr[7,11|13,22|12,13|22,23]" open[0,24|1,6] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="track" selfClosing name[1,6] content[24,24] startTag[0,24]
        attributes: Attribute[7,23] name="kind" value="SUBTITLES" name[7,11] value[13,22]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<track kind="SUBTITLES" />
```

## prints {"mode":"minify"}: code

```
<track kind=subtitles>
```

## prints {"mode":"copy"}: code

```
<track kind="SUBTITLES">
```
