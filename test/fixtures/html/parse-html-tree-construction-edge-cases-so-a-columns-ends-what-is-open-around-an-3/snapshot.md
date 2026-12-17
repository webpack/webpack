## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] text[13,14] open[14,18|15,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="div" name[1,4] content[5,18] startTag[0,5]
        childNodes: Element[5,18] name="option" name[6,12] content[13,18] startTag[5,13]
          childNodes[0]: Text[13,14] value="o"
          childNodes[1]: Element[14,18] name="hr" selfClosing name[15,17] content[18,18] startTag[14,18]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[18,18]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div><option>o<hr /></option></div>
```

## prints {"mode":"minify"}: code

```
<div><option>o<hr></div>
```

## prints {"mode":"copy"}: code

```
<div><option>o<hr>
```
