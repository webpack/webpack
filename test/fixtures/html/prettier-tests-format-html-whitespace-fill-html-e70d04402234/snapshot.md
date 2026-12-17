## tokenizes: tokens

```
open[0,3|1,2] text[3,6] attr[15,18|20,39|19,20|39,40]" attr[45,48|50,74|49,50|74,75]" attr[80,85|87,99|86,87|99,100]" open[6,105|7,10|103,104]/ open[105,113|106,112] text[113,133] close[133,142|135,141] text[142,494] close[494,498|496,497] text[498,499] end=499
```

## parses: tree

```
Document[0,499]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,498] name="p" name[1,2] content[3,494] startTag[0,3] endTag[494,498]
        childNodes[0]: Text[3,6] value="\n  "
        childNodes[1]: Element[6,105] name="img" selfClosing name[7,10] content[105,105] startTag[6,105]
          attributes[0]: Attribute[15,40] name="src" value="/images/pansies.jpg" name[15,18] value[20,39]
          attributes[1]: Attribute[45,75] name="alt" value="about fedco bottom image" name[45,48] value[50,74]
          attributes[2]: Attribute[80,100] name="style" value="float: left;" name[80,85] value[87,99]
        childNodes[2]: Element[105,142] name="strong" name[106,112] content[113,133] startTag[105,113] endTag[133,142]
          childNodes: Text[113,133] value="We are a cooperative"
        childNodes[3]: Text[142,494] value=", one of the few seed companies so organized\n  in the United States. Because we do not have an individual owner or beneficiary,\n  profit is not our primary goal. Consumers own 60% of the cooperative and worker\n  members 40%. Consumer and worker members share proportionately in the cooperative’s\n  profits through our annual patronage dividends.\n"
      childNodes[1]: Text[498,499] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>
  <img
    src="/images/pansies.jpg"
    alt="about fedco bottom image"
    style="float: left;"
  /><strong
    >We are a cooperative</strong
  >, one of the few seed companies so organized
  in the United States. Because we do not have an individual owner or beneficiary,
  profit is not our primary goal. Consumers own 60% of the cooperative and worker
  members 40%. Consumer and worker members share proportionately in the cooperative&#8217;s
  profits through our annual patronage dividends.
</p>

```

## prints {"mode":"minify"}: code

```
<p>
  <img src=/images/pansies.jpg alt="about fedco bottom image" style="float: left;"><strong>We are a cooperative</strong>, one of the few seed companies so organized
  in the United States. Because we do not have an individual owner or beneficiary,
  profit is not our primary goal. Consumers own 60% of the cooperative and worker
  members 40%. Consumer and worker members share proportionately in the cooperative’s
  profits through our annual patronage dividends.
</p>

```

## prints {"mode":"copy"}: code

```
<p>
  <img
    src="/images/pansies.jpg"
    alt="about fedco bottom image"
    style="float: left;"
  /><strong>We are a cooperative</strong>, one of the few seed companies so organized
  in the United States. Because we do not have an individual owner or beneficiary,
  profit is not our primary goal. Consumers own 60% of the cooperative and worker
  members 40%. Consumer and worker members share proportionately in the cooperative&#8217;s
  profits through our annual patronage dividends.
</p>

```
