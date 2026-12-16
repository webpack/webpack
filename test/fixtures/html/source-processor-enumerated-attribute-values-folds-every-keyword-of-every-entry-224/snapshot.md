## tokenizes: tokens

```
attr[7,26|28,38|27,28|38,39]" open[0,40|1,6] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="input" selfClosing name[1,6] content[40,40] startTag[0,40]
        attributes: Attribute[7,39] name="popovertargetaction" value="ZzCustomZz" name[7,26] value[28,38]
```

## parses: errors

```
warning[0,40]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input popovertargetaction="ZzCustomZz" />
```

## prints {"mode":"minify"}: code

```
<input popovertargetaction=ZzCustomZz>
```

## prints {"mode":"copy"}: code

```
<input popovertargetaction="ZzCustomZz">
```
