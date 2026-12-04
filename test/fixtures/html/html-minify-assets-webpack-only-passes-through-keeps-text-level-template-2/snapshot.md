## tokenizes: tokens

```
open[0,5|1,4] text[5,12] close[12,18|14,17] end=18
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="div" name[1,4] content[5,12] startTag[0,5] endTag[12,18]
        childNodes: Text[5,12] value="{{ t }}"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div>{{ t }}</div>
```

## prints {"print":"htmlMinify"}: code

```
<div>{{ t }}</div>
```
