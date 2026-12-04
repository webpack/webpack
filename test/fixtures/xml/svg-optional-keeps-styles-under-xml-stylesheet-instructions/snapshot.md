## tokenizes: tokens

```
comment[0,31|2,29|0,2]<? text[31,32] attr[37,42|44,70|43,44|70,71]" open[32,72|33,36] open[72,79|73,78] text[79,91] close[91,99|93,98] attr[105,110|112,113|111,112|113,114]" open[99,116|100,104|114,115]/ close[116,122|118,121] text[122,123] end=123
```

## parses: tree

```
Document[0,123]
  childNodes[0]: ProcessingInstruction[0,31] name="xml-stylesheet" value="href=\"a.css\""
  childNodes[1]: Element[32,122] name="svg" name[33,36] content[72,116] startTag[32,72] endTag[116,122]
    attributes: Attribute[37,71] name="xmlns" value="http://www.w3.org/2000/svg" name[37,42] value[44,70]
    childNodes[0]: Element[72,99] name="style" name[73,78] content[79,91] startTag[72,79] endTag[91,99]
      childNodes: Text[79,91] value=".a{fill:red}"
    childNodes[1]: Element[99,116] name="rect" selfClosing name[100,104] content[116,116] startTag[99,116]
      attributes: Attribute[105,114] name="class" value="a" name[105,110] value[112,113]
```

## prints {"xml":true,"mode":"minify"}: code

```
<?xml-stylesheet href="a.css"?><svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><rect class="a"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<?xml-stylesheet href="a.css"?><svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><rect class="a"/></svg>
```
