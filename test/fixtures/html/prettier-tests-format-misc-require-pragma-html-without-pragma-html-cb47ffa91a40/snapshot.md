## tokenizes: tokens

```
open[0,18|1,4] text[18,36] close[36,42|38,41] text[42,43] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,42] name="div" name[1,4] content[18,36] startTag[0,18] endTag[36,42]
        childNodes: Text[18,36] value="  666             "
      childNodes[1]: Text[42,43] value="\n"
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div
            >  666             </div>

```

## prints {"mode":"minify"}: code

```
<div>  666             </div>

```
