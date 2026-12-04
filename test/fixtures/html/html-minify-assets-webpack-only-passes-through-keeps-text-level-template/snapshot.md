## tokenizes: tokens

```
open[0,5|1,4] warning[9,10]:invalid-first-character-of-tag-name text[5,19] close[19,25|21,24] end=25
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="div" name[1,4] content[5,19] startTag[0,5] endTag[19,25]
        childNodes: Text[5,19] value="   <%= t %>   "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[9,10]:invalid-first-character-of-tag-name
```

## prints {"mode":"minify"}: code

```
<div>   <%= t %>   </div>
```

## prints {"print":"htmlMinify"}: code

```
<div>   <%= t %>   </div>
```
