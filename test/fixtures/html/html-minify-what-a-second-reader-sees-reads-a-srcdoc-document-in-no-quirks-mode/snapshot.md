## tokenizes: tokens

```
open[0,6|1,5] open[6,10|7,9] open[10,13|11,12] text[13,14] open[14,21|15,20] close[21,29|23,28] close[29,34|31,33] open[34,41|35,40] text[41,51] close[51,59|53,58] attr[62,68|-1,-1] open[59,69|60,61] text[69,71] close[71,75|73,74] close[75,83|77,82] close[83,90|85,89] end=90
```

## parses: tree

```
Document[0,90]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,90] name="math" mathml name[1,5] content[6,83] startTag[0,6] endTag[83,90]
        childNodes: Element[6,90] name="mi" mathml name[7,9] content[10,90] startTag[6,10]
          childNodes: Element[10,90] name="p" name[11,12] content[13,90] startTag[10,13]
            childNodes[0]: Text[13,14] value="a"
            childNodes[1]: Element[14,29] name="table" name[15,20] content[21,21] startTag[14,21] endTag[21,29]
            childNodes[2]: Element[34,59] name="title" name[35,40] content[41,51] startTag[34,41] endTag[51,59]
              childNodes: Text[41,51] value="<a title=\""
            childNodes[3]: Element[59,90] name="b" name[60,61] content[69,90] startTag[59,69]
              attributes: Attribute[62,68] name="data-x" name[62,68]
              childNodes: Text[69,71] value="\">"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[29,34]:unexpected-end-tag warning[71,75]:unexpected-end-tag warning[75,83]:unexpected-end-tag warning[83,90]:unexpected-end-tag warning[90,90]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<math
  ><mi
    ><p>a<table></table><title><a title="</title><b data-x>"></b></p></mi
  ></math
>
```

## prints {"mode":"copy"}: code

```
<math><mi><p>a<table></table></mi><title><a title="</title><b data-x>"></a></title></math>
```

## prints {"mode":"minify"}: code

```
<math><mi><p>a<table></table><title><a title="</title><b data-x>"></b></p></mi></math>
```

## prints {"as":"srcdoc","print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<math><mi><p>a<table></table></mi><title><a title="</title><b data-x>"></a></title></math>
```
