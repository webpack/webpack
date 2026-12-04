## tokenizes: tokens

```
comment[0,43|2,41|0,2]<? comment[43,71|45,69|43,45]<? open[71,75|72,73|73,74]/ end=75
```

## parses: tree

```
Document[0,75]
  childNodes[0]: ProcessingInstruction[0,43] name="xml-stylesheet" value="href='a.css' media=\"a>b\""
  childNodes[1]: ProcessingInstruction[43,71] name="target.v1" value="two\n lines "
  childNodes[2]: Element[71,75] name="r" selfClosing name[72,73] content[75,75] startTag[71,75]
```

## prints {"xml":true,"mode":"minify"}: code

```
"<?xml-stylesheet href='a.css' media=\"a>b\"?><?target.v1\r\n two\r\n lines ?><r/>"
```
