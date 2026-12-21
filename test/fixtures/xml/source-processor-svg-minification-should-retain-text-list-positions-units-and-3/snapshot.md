## tokenizes: tokens

```
doctype[0,102|10,13|-1,-1|-1,-1|15,100] attr[107,112|114,140|113,114|140,141]" open[102,142|103,106] attr[148,149|151,180|150,151|180,181]" attr[182,184|186,193|185,186|193,194]" attr[195,201|203,223|202,203|223,224]" open[142,225|143,147] text[225,226] attr[233,235|237,280|236,237|280,281]" open[226,282|227,232] text[282,284] close[284,292|286,291] close[292,299|294,298] open[299,307|300,306] attr[323,335|337,344|336,337|344,345]" open[307,347|308,322|345,346]/ attr[362,368|370,393|369,370|393,394]" open[347,396|348,361|394,395]/ close[396,405|398,404] attr[411,417|419,428|418,419|428,429]" open[405,431|406,410|429,430]/ close[431,437|433,436] end=437
```

## parses: tree

```
Document[0,437]
  childNodes[0]: Doctype[0,102] name="svg"
  childNodes[1]: Element[102,437] name="svg" name[103,106] content[142,431] startTag[102,142] endTag[431,437]
    attributes: Attribute[107,141] name="xmlns" value="http://www.w3.org/2000/svg" name[107,112] value[114,140]
    childNodes[0]: Element[142,299] name="text" name[143,147] content[225,292] startTag[142,225] endTag[292,299]
      attributes[0]: Attribute[148,181] name="x" value="+001.500px, 0002.00em 0003.0%" name[148,149] value[151,180]
      attributes[1]: Attribute[182,194] name="dy" value="+000.50" name[182,184] value[186,193]
      attributes[2]: Attribute[195,224] name="rotate" value="000.0,090.0, -000.00" name[195,201] value[203,223]
      childNodes[0]: Text[225,226] value="A"
      childNodes[1]: Element[226,292] name="tspan" name[227,232] content[282,284] startTag[226,282] endTag[284,292]
        attributes: Attribute[233,281] name="dx" value="9007199254740993 .123456789123456789 1e-400" name[233,235] value[237,280]
        childNodes: Text[282,284] value="BC"
    childNodes[1]: Element[299,405] name="filter" name[300,306] content[307,396] startTag[299,307] endTag[396,405]
      childNodes[0]: Element[307,347] name="feGaussianBlur" selfClosing name[308,322] content[347,347] startTag[307,347]
        attributes: Attribute[323,345] name="stdDeviation" value="+002.00" name[323,335] value[337,344]
      childNodes[1]: Element[347,396] name="feColorMatrix" selfClosing name[348,361] content[396,396] startTag[347,396]
        attributes: Attribute[362,394] name="values" value="+001.00,000.00, -000.00" name[362,368] value[370,393]
    childNodes[2]: Element[405,431] name="stop" selfClosing name[406,410] content[431,431] startTag[405,431]
      attributes: Attribute[411,429] name="offset" value="+0050.00%" name[411,417] value[419,428]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST text x CDATA #IMPLIED><!ATTLIST feGaussianBlur stdDeviation CDATA #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><text
  x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00"
>A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST text x CDATA #IMPLIED><!ATTLIST feGaussianBlur stdDeviation CDATA #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><text x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ATTLIST text x CDATA #IMPLIED><!ATTLIST feGaussianBlur stdDeviation CDATA #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><text x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<!DOCTYPE svg [<!ATTLIST text x CDATA #IMPLIED><!ATTLIST feGaussianBlur stdDeviation CDATA #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><text x="+001.500px, 0002.00em 0003.0%" dy=".5" rotate="0 90 -0">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="1 0 -0"/></filter><stop offset="50%"/></svg>
```
