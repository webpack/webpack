## tokenizes: tokens

```
doctype[0,31|10,13|-1,-1|22,29|-1,-1] attr[36,41|43,69|42,43|69,70]" attr[71,75|77,84|76,77|84,85]" open[31,86|32,35] attr[92,93|95,111|94,95|111,112]" attr[113,122|124,138|123,124|138,139]" open[86,141|87,91|139,140]/ open[141,145|142,143|143,144]/ close[145,151|147,150] end=151
```

## parses: tree

```
Document[0,151]
  childNodes[0]: Doctype[0,31] name="svg" systemId[22,29]
  childNodes[1]: Element[31,151] name="svg" name[32,35] content[86,145] startTag[31,86] endTag[145,151]
    attributes[0]: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    attributes[1]: Attribute[71,85] name="fill" value="#ff0000" name[71,75] value[77,84]
    childNodes[0]: Element[86,141] name="path" selfClosing name[87,91] content[141,141] startTag[86,141]
      attributes[0]: Attribute[92,112] name="d" value="M000 000L001 002" name[92,93] value[95,111]
      attributes[1]: Attribute[113,139] name="transform" value="scale(001 001)" name[113,122] value[124,138]
    childNodes[1]: Element[141,145] name="g" selfClosing name[142,143] content[145,145] startTag[141,145]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg" fill="#ff0000"><path d="M000 000L001 002" transform="scale(001 001)"/><g/></svg>
```
