## tokenizes: tokens

```
doctype[0,51|10,13|-1,-1|-1,-1|15,49] attr[56,61|63,89|62,63|89,90]" attr[91,95|97,100|96,97|100,101]" open[51,102|52,55] attr[108,114|116,123|115,116|123,124]" open[102,126|103,107|124,125]/ close[126,132|128,131] end=132
```

## parses: tree

```
Document[0,132]
  childNodes[0]: Doctype[0,51] name="svg"
  childNodes[1]: Element[51,132] name="svg" name[52,55] content[102,126] startTag[51,102] endTag[126,132]
    attributes[0]: Attribute[56,90] name="xmlns" value="http://www.w3.org/2000/svg" name[56,61] value[63,89]
    attributes[1]: Attribute[91,101] name="fill" value="lightgoldenrodyellow" name[91,95] value[97,100]
    childNodes: Element[102,126] name="path" selfClosing name[103,107] content[126,126] startTag[102,126]
      attributes: Attribute[108,124] name="stroke" value="#ff0000" name[108,114] value[116,123]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ENTITY c "lightgoldenrodyellow">]><svg xmlns="http://www.w3.org/2000/svg" fill="&c;"><path stroke="#ff0000"/></svg>
```

## prints {"xml":true,"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"xmlQuote":"'","renderEmbeddedSource":"builtin"}: code

```
<!DOCTYPE svg [<!ENTITY c "lightgoldenrodyellow">]><svg xmlns='http://www.w3.org/2000/svg' fill="&c;"><path stroke='red'/></svg>
```

## prints {"print":"processAsync","xml":true,"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"xmlQuote":"'","renderEmbeddedSource":"builtin"}: code

```
<!DOCTYPE svg [<!ENTITY c "lightgoldenrodyellow">]><svg xmlns='http://www.w3.org/2000/svg' fill="&c;"><path stroke='red'/></svg>
```
