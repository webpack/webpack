## tokenizes: tokens

```
attr[5,8|10,48|9,10|48,49]" open[0,50|1,4] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="img" selfClosing name[1,4] content[50,50] startTag[0,50]
        attributes: Attribute[5,49] name="alt" value="say \"hi\" to \"them\"" name[5,8] value[10,48]
```

## parses: errors

```
warning[0,50]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img alt='say "hi" to "them"' />
```

## prints {"mode":"minify"}: code

```
<img alt='say "hi" to "them"'>
```

## prints {"mode":"copy"}: code

```
<img alt="say &quot;hi&quot; to &quot;them&quot;">
```
