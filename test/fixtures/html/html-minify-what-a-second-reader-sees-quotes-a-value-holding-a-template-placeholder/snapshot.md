## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[26,29|31,39|30,31|39,40]" attr[41,46|48,52|47,48|52,53]" attr[54,59|61,66|60,61|66,67]" attr[68,70|72,76|71,72|76,77]" attr[78,81|82,83] open[21,84|22,25] end=84
```

## parses: tree

```
Document[0,84]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,84] name="body" name[16,20] content[21,84] startTag[15,21]
      childNodes: Element[21,84] name="img" selfClosing name[22,25] content[84,84] startTag[21,84]
        attributes[0]: Attribute[26,40] name="alt" value="{{name}}" name[26,29] value[31,39]
        attributes[1]: Attribute[41,53] name="title" value="${w}" name[41,46] value[48,52]
        attributes[2]: Attribute[54,67] name="class" value="[[u]]" name[54,59] value[61,66]
        attributes[3]: Attribute[68,77] name="id" value="#{s}" name[68,70] value[72,76]
        attributes[4]: Attribute[78,83] name="src" value="x" name[78,81] value[82,83]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><body
  ><img alt="{{name}}" title="${w}" class="[[u]]" id="#{s}" src="x" /></body
>
```

## prints {"mode":"copy"}: code

```
<!doctype html><body><img alt="{{name}}" title="${w}" class="[[u]]" id="#{s}" src=x>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><img alt="{{name}}" title="${w}" class="[[u]]" id="#{s}" src=x></body>
```

## prints {"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><body><img alt="{{name}}" title="${w}" class="[[u]]" id="#{s}" src=x></body>
```
