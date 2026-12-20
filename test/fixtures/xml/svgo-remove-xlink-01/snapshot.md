## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,106|91,92|106,107]" open[0,108|1,4] text[108,111] open[111,117|112,116] text[117,122] attr[138,140|142,143|141,142|143,144]" attr[145,147|149,155|148,149|155,156]" attr[157,159|161,166|160,161|166,167]" attr[168,170|172,178|171,172|178,179]" attr[180,182|184,189|183,184|189,190]" attr[191,204|206,220|205,206|220,221]" open[122,222|123,137] text[222,229] attr[235,241|243,244|242,243|244,245]" attr[246,256|258,265|257,258|265,266]" open[229,268|230,234|266,267]/ text[268,275] attr[281,287|289,290|288,289|290,291]" attr[292,302|304,311|303,304|311,312]" open[275,314|276,280|312,313]/ text[314,319] close[319,336|321,335] text[336,341] attr[357,359|361,362|360,361|362,363]" attr[364,366|368,374|367,368|374,375]" attr[376,378|380,385|379,380|385,386]" attr[387,389|391,397|390,391|397,398]" attr[399,401|403,408|402,403|408,409]" attr[410,420|422,424|421,422|424,425]" open[341,427|342,356|425,426]/ text[427,430] close[430,437|432,436] text[437,438] close[438,444|440,443] text[444,445] end=445
```

## parses: tree

```
Document[0,445]
  childNodes: Element[0,444] name="svg" name[1,4] content[108,438] startTag[0,108] endTag[438,444]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,107] name="viewBox" value="0 0 348.61 100" name[83,90] value[92,106]
    childNodes[0]: Text[108,111] value="\n  "
    childNodes[1]: Element[111,437] name="defs" name[112,116] content[117,430] startTag[111,117] endTag[430,437]
      childNodes[0]: Text[117,122] value="\n    "
      childNodes[1]: Element[122,336] name="linearGradient" name[123,137] content[222,319] startTag[122,222] endTag[319,336]
        attributes[0]: Attribute[138,144] name="id" value="a" name[138,140] value[142,143]
        attributes[1]: Attribute[145,156] name="x1" value="263.36" name[145,147] value[149,155]
        attributes[2]: Attribute[157,167] name="y1" value="14.74" name[157,159] value[161,166]
        attributes[3]: Attribute[168,179] name="x2" value="333.47" name[168,170] value[172,178]
        attributes[4]: Attribute[180,190] name="y2" value="84.85" name[180,182] value[184,189]
        attributes[5]: Attribute[191,221] name="gradientUnits" value="userSpaceOnUse" name[191,204] value[206,220]
        childNodes[0]: Text[222,229] value="\n      "
        childNodes[1]: Element[229,268] name="stop" selfClosing name[230,234] content[268,268] startTag[229,268]
          attributes[0]: Attribute[235,245] name="offset" value="0" name[235,241] value[243,244]
          attributes[1]: Attribute[246,266] name="stop-color" value="#45afe4" name[246,256] value[258,265]
        childNodes[2]: Text[268,275] value="\n      "
        childNodes[3]: Element[275,314] name="stop" selfClosing name[276,280] content[314,314] startTag[275,314]
          attributes[0]: Attribute[281,291] name="offset" value="1" name[281,287] value[289,290]
          attributes[1]: Attribute[292,312] name="stop-color" value="#364f9e" name[292,302] value[304,311]
        childNodes[4]: Text[314,319] value="\n    "
      childNodes[2]: Text[336,341] value="\n    "
      childNodes[3]: Element[341,427] name="linearGradient" selfClosing name[342,356] content[427,427] startTag[341,427]
        attributes[0]: Attribute[357,363] name="id" value="b" name[357,359] value[361,362]
        attributes[1]: Attribute[364,375] name="x1" value="262.64" name[364,366] value[368,374]
        attributes[2]: Attribute[376,386] name="y1" value="15.46" name[376,378] value[380,385]
        attributes[3]: Attribute[387,398] name="x2" value="332.75" name[387,389] value[391,397]
        attributes[4]: Attribute[399,409] name="y2" value="85.57" name[399,401] value[403,408]
        attributes[5]: Attribute[410,425] name="xlink:href" value="#a" name[410,420] value[422,424]
      childNodes[4]: Text[427,430] value="\n  "
    childNodes[2]: Text[437,438] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="0 0 348.61 100"
>
  <defs>
    <linearGradient
  id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85"
  gradientUnits="userSpaceOnUse"
>
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient
  id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" xlink:href="#a"
/>
  </defs>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 348.61 100" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><linearGradient id="a" x1="263.36" x2="333.47" y1="14.74" y2="84.85" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#45afe4"/><stop offset="1" stop-color="#364f9e"/></linearGradient><linearGradient id="b" x1="262.64" x2="332.75" y1="15.46" y2="85.57" xlink:href="#a"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 348.61 100">
  <defs>
    <linearGradient id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" xlink:href="#a"/>
  </defs>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 348.61 100">
  <defs>
    <linearGradient id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" xlink:href="#a"/>
  </defs>
</svg>

```
