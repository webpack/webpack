## tokenizes: tokens

```
open[0,6|1,5] attr[10,11|13,13|12,13|13,14]" open[6,15|7,9] close[15,20|17,19] close[20,27|22,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="math" mathml name[1,5] content[6,20] startTag[0,6] endTag[20,27]
        childNodes: Element[6,20] name="mi" mathml name[7,9] content[15,15] startTag[6,15] endTag[15,20]
          attributes: Attribute[10,14] name="x" name[10,11] value[13,13]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<math><mi x=""></mi></math>
```

## prints {"mode":"minify"}: code

```
<math><mi x></mi></math>
```
