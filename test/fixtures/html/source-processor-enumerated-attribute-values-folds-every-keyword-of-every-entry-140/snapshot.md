## tokenizes: tokens

```
attr[8,27|29,33|28,29|33,34]" open[0,35|1,7] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="button" name[1,7] content[35,35] startTag[0,35]
        attributes: Attribute[8,34] name="popovertargetaction" value="hide" name[8,27] value[29,33]
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag warning[35,35]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button popovertargetaction="hide"></button>
```

## prints {"mode":"minify"}: code

```
<button popovertargetaction=hide></button>
```

## prints {"mode":"copy"}: code

```
<button popovertargetaction="hide">
```
