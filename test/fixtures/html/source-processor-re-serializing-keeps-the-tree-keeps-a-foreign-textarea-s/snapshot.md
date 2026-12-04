## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] text[16,18] end=18
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="math" mathml name[1,5] content[6,18] startTag[0,6]
        childNodes: Element[6,18] name="textarea" mathml name[7,15] content[16,18] startTag[6,16]
          childNodes: Text[16,18] value="\ny"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[18,18]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<math><textarea>
y</textarea></math>
```

## prints {"mode":"beautify"}: code

```
<math><textarea>
y</textarea></math>
```
