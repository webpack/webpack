## tokenizes: tokens

```
attr[6,7|9,10|8,9|10,11]" attr[12,13|15,16|14,15|16,17]" open[0,19|1,5|17,18]/ end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,19] name="Root" selfClosing name[1,5] content[19,19] startTag[0,19]
    attributes[0]: Attribute[6,11] name="z" value="1" name[6,7] value[9,10]
    attributes[1]: Attribute[12,17] name="A" value="2" name[12,13] value[15,16]
```

## prints {"xml":true,"mode":"minify"}: code

```
<Root z="1" A="2"/>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true}: code

```
<Root A="2" z="1"/>
```

## prints {"xml":true,"mode":"beautify","sortAttributes":true}: code

```
<Root z="1" A="2"/>
```
