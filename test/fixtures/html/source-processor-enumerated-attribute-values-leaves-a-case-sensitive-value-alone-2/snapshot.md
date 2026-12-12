## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,29|21,22|29,30]" open[0,31|1,4] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="div" name[1,4] content[31,31] startTag[0,31]
        attributes[0]: Attribute[5,14] name="id" value="MyId" name[5,7] value[9,13]
        attributes[1]: Attribute[15,30] name="class" value="MyClass" name[15,20] value[22,29]
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div id="MyId" class="MyClass"></div>
```

## prints {"mode":"minify"}: code

```
<div id=MyId class=MyClass></div>
```

## prints {"mode":"copy"}: code

```
<div id="MyId" class="MyClass">
```
