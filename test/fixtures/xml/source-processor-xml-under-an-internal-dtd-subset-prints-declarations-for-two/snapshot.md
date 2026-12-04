## tokenizes: tokens

```
doctype[0,71|10,11|-1,-1|-1,-1|13,69] attr[74,75|77,80|76,77|80,81]" open[71,82|72,73] open[82,86|83,84|84,85]/ attr[89,90|92,95|91,92|95,96]" open[86,98|87,88|96,97]/ close[98,102|100,101] end=102
```

## parses: tree

```
Document[0,102]
  childNodes[0]: Doctype[0,71] name="d"
  childNodes[1]: Element[71,102] name="d" name[72,73] content[82,98] startTag[71,82] endTag[98,102]
    attributes: Attribute[74,81] name="a" value="1" name[74,75] value[77,80]
    childNodes[0]: Element[82,86] name="e" selfClosing name[83,84] content[86,86] startTag[82,86]
      attributes: Attribute[-1,-1] name="b" value="y"
    childNodes[1]: Element[86,98] name="e" selfClosing name[87,88] content[98,98] startTag[86,98]
      attributes: Attribute[89,96] name="b" value="2" name[89,90] value[92,95]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ATTLIST d a NMTOKEN " x "><!ATTLIST e b NMTOKEN " y ">]><d a="1"><e/><e b="2"/></d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d a NMTOKEN " x "><!ATTLIST e b NMTOKEN " y ">]><d a=" 1 "><e/><e b=" 2 "/></d>
```
