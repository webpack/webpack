## tokenizes: tokens

```
comment[0,43|2,41|0,2]<? attr[48,53|55,81|54,55|81,82]" open[43,83|44,47] comment[83,93|87,90|83,87]<!-- open[93,99|94,98] text[99,105] close[105,112|107,111] close[112,118|114,117] text[118,119] end=119
```

## parses: tree

```
Document[0,119]
  childNodes[0]: ProcessingInstruction[0,43] name="xml" value="version=\"1.0\" encoding=\"ISO-8859-1\""
  childNodes[1]: Element[43,118] name="svg" name[44,47] content[83,112] startTag[43,83] endTag[112,118]
    attributes: Attribute[48,82] name="xmlns" value="http://www.w3.org/2000/svg" name[48,53] value[55,81]
    childNodes[0]: Comment[83,93] value=" c "
    childNodes[1]: Element[93,112] name="text" name[94,98] content[99,105] startTag[93,99] endTag[105,112]
      childNodes: Text[99,105] value="é"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="ISO-8859-1"?><svg xmlns="http://www.w3.org/2000/svg"><!-- c --><text>&#233;</text></svg>
```

## prints {"mode":"minify"}: code

```
<?xml version="1.0" encoding="ISO-8859-1"?><svg xmlns="http://www.w3.org/2000/svg"><text>é</text></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="ISO-8859-1"?><svg xmlns="http://www.w3.org/2000/svg"><!-- c --><text>&#233;</text></svg>

```

## prints {"print":"xmlMinify","minimizer":{"asset":"a.svg"}}: code

```
<?xml version="1.0" encoding="ISO-8859-1"?><svg xmlns="http://www.w3.org/2000/svg"><!-- c --><text>&#233;</text></svg>

── warnings
Left as written: the document declares an encoding other than UTF-8, which the XML minifier reads only as UTF-8
```
