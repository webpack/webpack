## tokenizes: tokens

```
attr[5,8|10,18|9,10|18,19]" open[0,20|1,4] close[20,26|22,25] end=26
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="div" name[1,4] content[20,20] startTag[0,20] endTag[20,26]
        attributes: Attribute[5,19] name="bar" value="ZZ&gt=YY" name[5,8] value[10,18]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div bar="ZZ&gt=YY"></div>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="div" name[1,4] content[20,20] startTag[0,20] endTag[20,26]
        attributes: Attribute[5,19] name="bar" value="ZZ&gt=YY" name[5,8] value[10,18]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```
