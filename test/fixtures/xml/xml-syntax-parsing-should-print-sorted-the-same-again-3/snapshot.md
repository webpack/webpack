## tokenizes: tokens

```
doctype[0,69|10,14|-1,-1|-1,-1|16,67] open[69,75|70,74] attr[81,82|84,85|83,84|85,86]" attr[87,88|90,98|89,90|98,99]" open[75,101|76,80|99,100]/ open[101,108|102,106|106,107]/ open[108,115|109,113|113,114]/ attr[122,123|125,126|124,125|126,127]" open[115,129|116,121|127,128]/ close[129,136|131,135] end=136
```

## parses: tree

```
Document[0,136]
  childNodes[0]: Doctype[0,69] name="root"
  childNodes[1]: Element[69,136] name="root" name[70,74] content[75,129] startTag[69,75] endTag[129,136]
    childNodes[0]: Element[75,101] name="item" selfClosing name[76,80] content[101,101] startTag[75,101]
      attributes[0]: Attribute[81,86] name="a" value="1" name[81,82] value[84,85]
      attributes[1]: Attribute[87,99] name="z" value="explicit" name[87,88] value[90,98]
      attributes[2]: Attribute[-1,-1] name="b" value="default"
    childNodes[1]: Element[101,108] name="item" selfClosing name[102,106] content[108,108] startTag[101,108]
      attributes[0]: Attribute[-1,-1] name="z" value="default"
      attributes[1]: Attribute[-1,-1] name="b" value="default"
    childNodes[2]: Element[108,115] name="item" selfClosing name[109,113] content[115,115] startTag[108,115]
      attributes[0]: Attribute[-1,-1] name="z" value="default"
      attributes[1]: Attribute[-1,-1] name="b" value="default"
    childNodes[3]: Element[115,129] name="other" selfClosing name[116,121] content[129,129] startTag[115,129]
      attributes: Attribute[122,127] name="a" value="2" name[122,123] value[125,126]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE root [<!ATTLIST item z CDATA "default" b CDATA "default">]><root><item a="1" z="explicit"/><item/><item/><other a="2"/></root>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true}: code

```
<!DOCTYPE root [<!ATTLIST item z CDATA "default" b CDATA "default">]><root><item a="1" z="explicit"/><item/><item/><other a="2"/></root>
```
