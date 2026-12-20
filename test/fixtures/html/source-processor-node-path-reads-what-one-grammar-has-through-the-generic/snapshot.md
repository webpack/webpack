## tokenizes: tokens

```
doctype[0,65|10,14|23,48|51,63] open[65,68|66,67] text[68,69] close[69,73|71,72] open[73,77|74,76] text[77,78] open[78,83|79,82] open[83,90|84,88|88,89]/ close[90,96|92,95] open[96,102|97,101] open[102,107|103,105|105,106]/ close[107,114|109,113] end=114
```

## parses: tree

```
Document[0,114]
  childNodes[0]: Doctype[0,65] name="html" publicId[23,48] systemId[51,63]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[65,73] name="p" name[66,67] content[68,69] startTag[65,68] endTag[69,73]
        childNodes: Text[68,69] value="a"
      childNodes[1]: Element[73,114] name="li" name[74,76] content[77,114] startTag[73,77]
        childNodes[0]: Text[77,78] value="b"
        childNodes[1]: Element[78,96] name="svg" svg name[79,82] content[83,90] startTag[78,83] endTag[90,96]
          childNodes: Element[83,90] name="path" svg selfClosing name[84,88] content[90,90] startTag[83,90]
        childNodes[2]: Element[96,114] name="math" mathml name[97,101] content[102,107] startTag[96,102] endTag[107,114]
          childNodes: Element[102,107] name="mi" mathml selfClosing name[103,105] content[107,107] startTag[102,107]
```

## parses: errors

```
warning[0,65]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "about:legacy"><p
  >a</p
><li>b<svg><path /></svg><math><mi /></math></li>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01//EN" "about:legacy"><p>a</p><li>b<svg><path/></svg><math><mi/></math>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "about:legacy"><p>a</p><li>b<svg><path/></svg><math><mi/></math>
```
