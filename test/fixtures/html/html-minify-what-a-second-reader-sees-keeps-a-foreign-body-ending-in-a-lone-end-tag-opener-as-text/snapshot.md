## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,54] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,54] name="svg" svg name[1,4] content[5,54] startTag[0,5]
        childNodes: Element[5,54] name="style" svg name[6,11] content[12,54] startTag[5,12]
          childNodes: Text[12,54] value="{{live}} {{literal}}</"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[54,54]:eof-before-tag-name warning[54,54]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<svg><style>&#123;&#123;live&#125;&#125; {{literal}}&lt;/</style></svg>
```

## prints {"mode":"copy"}: code

```
<svg><style>&#123;&#123;live&#125;&#125; {{literal}}</
```
