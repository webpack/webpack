## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,31|33,36|32,33|36,37]" attr[38,45|47,52|46,47|52,53]" open[21,54|22,26] open[54,61|55,60] text[61,62] close[62,70|64,69] attr[78,85|87,92|86,87|92,93]" attr[94,97|99,103|98,99|103,104]" open[70,105|71,77] close[105,114|107,113] end=114
```

## parses: tree

```
Document[0,114]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,114] name="head" name[16,20] content[21,114] startTag[15,21]
      childNodes[0]: Element[21,54] name="meta" selfClosing name[22,26] content[54,54] startTag[21,54]
        attributes[0]: Attribute[27,37] name="name" value="a>b" name[27,31] value[33,36]
        attributes[1]: Attribute[38,53] name="charset" value="utf-8" name[38,45] value[47,52]
      childNodes[1]: Element[54,70] name="title" name[55,60] content[61,62] startTag[54,61] endTag[62,70]
        childNodes: Text[61,62] value="t"
      childNodes[2]: Element[70,114] name="script" name[71,77] content[105,105] startTag[70,105] endTag[105,114]
        attributes[0]: Attribute[78,93] name="charset" value="utf-8" name[78,85] value[87,92]
        attributes[1]: Attribute[94,104] name="src" value="a.js" name[94,97] value[99,103]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta name="a>b" charset="utf-8" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta name="a>b" charset=utf-8><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta name="a>b" charset=utf-8><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta name="a>b" charset="utf-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
