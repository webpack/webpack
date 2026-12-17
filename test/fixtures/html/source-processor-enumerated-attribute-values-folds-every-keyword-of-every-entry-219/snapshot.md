## tokenizes: tokens

```
attr[7,26|28,34|27,28|34,35]" open[0,36|1,6] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="input" selfClosing name[1,6] content[36,36] startTag[0,36]
        attributes: Attribute[7,35] name="popovertargetaction" value="toggle" name[7,26] value[28,34]
```

## parses: errors

```
warning[0,36]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input popovertargetaction="toggle" />
```

## prints {"mode":"minify"}: code

```
<input popovertargetaction=toggle>
```

## prints {"mode":"copy"}: code

```
<input popovertargetaction="toggle">
```
