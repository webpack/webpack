## tokenizes: tokens

```
attr[7,26|28,32|27,28|32,33]" open[0,34|1,6] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="input" selfClosing name[1,6] content[34,34] startTag[0,34]
        attributes: Attribute[7,33] name="popovertargetaction" value="SHOW" name[7,26] value[28,32]
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input popovertargetaction="SHOW" />
```

## prints {"mode":"minify"}: code

```
<input popovertargetaction=show>
```

## prints {"mode":"copy"}: code

```
<input popovertargetaction="SHOW">
```
