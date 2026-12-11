## tokenizes: tokens

```
attr[10,17|19,56|18,19|56,57]" open[0,59|1,7] close[59,68|61,67] text[68,69] attr[79,86|88,135|87,88|135,136]" open[69,138|70,76] close[138,147|140,146] text[147,148] end=148
```

## parses: tree

```
Document[0,148]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,68] name="button" name[1,7] content[59,59] startTag[0,59] endTag[59,68]
        attributes: Attribute[10,57] name="onclick" value="[foo, bar].forEach((fn) => void fn())" name[10,17] value[19,56]
      childNodes[1]: Text[68,69] value="\n"
      childNodes[2]: Element[69,147] name="button" name[70,76] content[138,138] startTag[69,138] endTag[138,147]
        attributes: Attribute[79,136] name="onclick" value="[foo, bar].forEach((fn) => void fn()); alert(1)" name[79,86] value[88,135]
      childNodes[3]: Text[147,148] value="\n"
```

## parses: errors

```
warning[0,59]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button
  onclick="[foo, bar].forEach((fn) => void fn())"
></button>
<button
  onclick="[foo, bar].forEach((fn) => void fn()); alert(1)"
></button>

```

## prints {"mode":"minify"}: code

```
<button onclick="[foo, bar].forEach((fn) => void fn())"></button>
<button onclick="[foo, bar].forEach((fn) => void fn()); alert(1)"></button>

```
