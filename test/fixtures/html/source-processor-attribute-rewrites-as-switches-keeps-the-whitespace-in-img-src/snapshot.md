## tokenizes: tokens

```
attr[5,8|10,19|9,10|19,20]" attr[21,24|25,26] open[0,27|1,4] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="img" selfClosing name[1,4] content[27,27] startTag[0,27]
        attributes[0]: Attribute[5,20] name="src" value="  a.png  " name[5,8] value[10,19]
        attributes[1]: Attribute[21,26] name="alt" value="a" name[21,24] value[25,26]
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="  a.png  " alt="a" />
```

## prints {"mode":"minify"}: code

```
<img src=a.png alt=a>
```

## prints {"mode":"minify","transforms":{"normalizeUrlAttributes":false}}: code

```
<img src="  a.png  " alt=a>
```

## prints {"mode":"copy"}: code

```
<img src="  a.png  " alt=a>
```
