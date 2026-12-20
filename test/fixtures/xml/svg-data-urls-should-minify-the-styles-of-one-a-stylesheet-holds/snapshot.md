## tokenizes: tokens

```
text[0,37] attr[42,47|48,80] open[37,81|38,41] open[81,88|82,87] text[88,111] close[111,119|113,118] attr[125,130|131,139] open[119,140|120,124] close[140,146|142,145] text[146,148] end=148
```

## parses: tree

```
Document[0,148]
  childNodes: Element[37,146] name="svg" name[38,41] content[81,140] startTag[37,81] endTag[140,146]
    attributes: Attribute[42,80] name="xmlns" value="%22http://www.w3.org/2000/svg%22" name[42,47] value[48,80]
    childNodes[0]: Element[81,119] name="style" name[82,87] content[88,111] startTag[81,88] endTag[111,119]
      childNodes: Text[88,111] value=".b { fill : %23ff0000 }"
    childNodes[1]: Element[119,140] name="rect" name[120,124] content[140,140] startTag[119,140]
      attributes: Attribute[125,139] name="class" value="%22b%22/" name[125,130] value[131,139]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns=%22http://www.w3.org/2000/svg%22><style>.b { fill : %23ff0000 }</style><rect class=%22b%22/></rect></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="%22http://www.w3.org/2000/svg%22"><style>.b { fill : %23ff0000 }</style><rect class="%22b%22/"/></svg>
```

## prints {"mode":"copy"}: code

```
background : url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22><style>.b { fill : %23ff0000 }</style><rect class=%22b%22/></svg>')
```
