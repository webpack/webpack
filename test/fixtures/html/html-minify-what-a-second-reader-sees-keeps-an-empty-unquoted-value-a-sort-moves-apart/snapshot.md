## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[24,29|31,47|30,31|47,48]" warning[50,51]:unexpected-character-in-attribute-name warning[52,53]:missing-attribute-value attr[49,51|52,52] open[21,53|22,23] text[53,54] close[54,58|56,57] attr[61,66|68,84|67,68|84,85]" warning[92,93]:missing-attribute-value attr[86,91|92,92] open[58,93|59,60] text[93,94] close[94,98|96,97] end=98
```

## parses: tree

```
Document[0,98]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,98] name="body" name[16,20] content[21,98] startTag[15,21]
      childNodes[0]: Element[21,58] name="p" name[22,23] content[53,54] startTag[21,53] endTag[54,58]
        attributes[0]: Attribute[24,48] name="title" value="<b data-x>" name[24,29] value[31,47]
        attributes[1]: Attribute[49,52] name="a\"" name[49,51] value[52,52]
        childNodes: Text[53,54] value="x"
      childNodes[1]: Element[58,98] name="p" name[59,60] content[93,94] startTag[58,93] endTag[94,98]
        attributes[0]: Attribute[61,85] name="title" value="<b data-x>" name[61,66] value[68,84]
        attributes[1]: Attribute[86,92] name="class" name[86,91] value[92,92]
        childNodes: Text[93,94] value="y"
```

## parses: errors

```
warning[50,51]:unexpected-character-in-attribute-name warning[52,53]:missing-attribute-value warning[92,93]:missing-attribute-value
```

## prints {"mode":"beautify"}: code

```
<!doctype html><body
  ><p title="&lt;b data-x&gt;" a"=>x</p
  ><p title="&lt;b data-x&gt;" class=>y</p></body
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><p title="<b data-x>" a"="">x<p title="<b data-x>" class>y</body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><body><p title="&lt;b data-x&gt;" a"=>x</p><p title="&lt;b data-x&gt;" class=>y</p>
```

## prints {"sortAttributes":true,"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><body><p title="<b data-x>" a"="">x<p title="<b data-x>" class>y</body>
```

## prints {"sortAttributes":true,"normalizeAttributeQuotes":false,"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><body><p title="<b data-x>" a"="">x<p title="<b data-x>" class="">y</body>
```
