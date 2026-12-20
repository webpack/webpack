## tokenizes: tokens

```
attr[8,27|29,35|28,29|35,36]" open[0,37|1,7] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="button" name[1,7] content[37,37] startTag[0,37]
        attributes: Attribute[8,36] name="popovertargetaction" value="TOGGLE" name[8,27] value[29,35]
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button popovertargetaction="TOGGLE"></button>
```

## prints {"mode":"minify"}: code

```
<button popovertargetaction=toggle></button>
```

## prints {"mode":"copy"}: code

```
<button popovertargetaction="TOGGLE">
```
