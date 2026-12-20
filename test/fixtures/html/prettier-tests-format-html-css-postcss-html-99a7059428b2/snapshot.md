## tokenizes: tokens

```
attr[7,11|13,21|12,13|21,22]" open[0,23|1,6] text[23,68] close[68,76|70,75] text[76,78] attr[85,89|91,98|90,91|98,99]" open[78,100|79,84] text[100,145] close[145,153|147,152] text[153,154] end=154
```

## parses: tree

```
Document[0,154]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,76] name="style" name[1,6] content[23,68] startTag[0,23] endTag[68,76]
        attributes: Attribute[7,22] name="type" value="text/css" name[7,11] value[13,21]
        childNodes: Text[23,68] value="\n  body { background: navy; color: yellow; }\n"
      childNodes[1]: Text[76,78] value="\n\n"
      childNodes[2]: Element[78,153] name="style" name[79,84] content[100,145] startTag[78,100] endTag[145,153]
        attributes: Attribute[85,99] name="lang" value="postcss" name[85,89] value[91,98]
        childNodes: Text[100,145] value="\n  body { background: navy; color: yellow; }\n"
      childNodes[3]: Text[153,154] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style type="text/css">
  body { background: navy; color: yellow; }
</style>

<style lang="postcss">
  body { background: navy; color: yellow; }
</style>

```

## prints {"mode":"minify"}: code

```
<style type=text/css>
  body { background: navy; color: yellow; }
</style><style lang=postcss>
  body { background: navy; color: yellow; }
</style>
```
