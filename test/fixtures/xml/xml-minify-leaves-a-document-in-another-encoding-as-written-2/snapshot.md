## tokenizes: tokens

```
comment[0,44|2,42|0,2]<? attr[49,54|56,82|55,56|82,83]" open[44,84|45,48] comment[84,94|88,91|84,88]<!-- open[94,98|95,96|96,97]/ close[98,104|100,103] end=104
```

## parses: tree

```
Document[0,104]
  childNodes[0]: ProcessingInstruction[0,44] name="xml" value="version=\"1.0\" encoding=\"ISO-2022-JP\""
  childNodes[1]: Element[44,104] name="svg" name[45,48] content[84,98] startTag[44,84] endTag[98,104]
    attributes: Attribute[49,83] name="xmlns" value="http://www.w3.org/2000/svg" name[49,54] value[56,82]
    childNodes[0]: Comment[84,94] value=" c "
    childNodes[1]: Element[94,98] name="g" selfClosing name[95,96] content[98,98] startTag[94,98]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="ISO-2022-JP"?><svg xmlns="http://www.w3.org/2000/svg"><!-- c --><g/></svg>
```

## prints {"mode":"minify"}: code

```
<?xml version="1.0" encoding="ISO-2022-JP"?><svg xmlns="http://www.w3.org/2000/svg"><g/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"a.svg"}}: code

```
<?xml version="1.0" encoding="ISO-2022-JP"?><svg xmlns="http://www.w3.org/2000/svg"><g/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"buffer":true}}: code

```
<?xml version="1.0" encoding="ISO-2022-JP"?><svg xmlns="http://www.w3.org/2000/svg"><g/></svg>
```
