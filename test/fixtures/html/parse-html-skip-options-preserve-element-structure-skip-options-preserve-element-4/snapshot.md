## tokenizes: tokens

```
open[0,7|1,5|5,6]/ text[7,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="rect" name[1,5] content[7,11] startTag[0,7]
        childNodes: Text[7,11] value="text"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[0,7]:non-void-html-element-start-tag-with-trailing-solidus warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<rect />text</rect>
```

## prints {"mode":"minify"}: code

```
<rect>text</rect>
```

## prints {"mode":"copy"}: code

```
<rect/>text
```
