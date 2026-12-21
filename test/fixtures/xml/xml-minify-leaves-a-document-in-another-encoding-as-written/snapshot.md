## tokenizes: tokens

```
comment[0,44|2,42|0,2]<? attr[49,54|56,82|55,56|82,83]" open[44,84|45,48] comment[84,96|88,93|84,88]<!-- open[96,100|97,98|98,99]/ comment[100,112|104,109|100,104]<!-- close[112,118|114,117] end=118
```

## parses: tree

```
Document[0,118]
  childNodes[0]: ProcessingInstruction[0,44] name="xml" value="version=\"1.0\" encoding=\"ISO-2022-JP\""
  childNodes[1]: Element[44,118] name="svg" name[45,48] content[84,112] startTag[44,84] endTag[112,118]
    attributes: Attribute[49,83] name="xmlns" value="http://www.w3.org/2000/svg" name[49,54] value[56,82]
    childNodes[0]: Comment[84,96] value=" \u001b$B "
    childNodes[1]: Element[96,100] name="g" selfClosing name[97,98] content[100,100] startTag[96,100]
    childNodes[2]: Comment[100,112] value=" \u001b(B "
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="ISO-2022-JP"?><svg xmlns="http://www.w3.org/2000/svg"><!-- \u001b$B --><g/><!-- \u001b(B --></svg>
```

## prints {"mode":"minify"}: code

```
<?xml version="1.0" encoding="ISO-2022-JP"?><svg xmlns="http://www.w3.org/2000/svg"><g/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"a.svg"}}: code

```
<?xml version="1.0" encoding="ISO-2022-JP"?><svg xmlns="http://www.w3.org/2000/svg"><!-- \u001b$B --><g/><!-- \u001b(B --></svg>
── warnings
Left as written: the document declares an encoding other than UTF-8, which the XML minifier reads only as UTF-8
```
