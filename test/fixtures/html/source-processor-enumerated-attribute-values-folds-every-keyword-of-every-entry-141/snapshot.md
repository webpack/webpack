## tokenizes: tokens

```
attr[8,27|29,39|28,29|39,40]" open[0,41|1,7] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="button" name[1,7] content[41,41] startTag[0,41]
        attributes: Attribute[8,40] name="popovertargetaction" value="ZzCustomZz" name[8,27] value[29,39]
```

## parses: errors

```
warning[0,41]:expected-doctype-but-got-start-tag warning[41,41]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button popovertargetaction="ZzCustomZz"></button>
```

## prints {"mode":"minify"}: code

```
<button popovertargetaction=ZzCustomZz></button>
```

## prints {"mode":"copy"}: code

```
<button popovertargetaction="ZzCustomZz">
```
