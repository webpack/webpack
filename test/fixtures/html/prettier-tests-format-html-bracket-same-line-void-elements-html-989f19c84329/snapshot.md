## tokenizes: tokens

```
attr[5,24|26,86|25,26|86,87]" attr[88,91|93,100|92,93|100,101]" open[0,103|1,4|101,102]/ text[103,104] attr[109,112|114,121|113,114|121,122]" open[104,124|105,108|122,123]/ attr[129,132|134,141|133,134|141,142]" open[124,144|125,128|142,143]/ attr[149,152|154,161|153,154|161,162]" open[144,164|145,148|162,163]/ attr[169,172|174,181|173,174|181,182]" open[164,184|165,168|182,183]/ attr[189,192|194,201|193,194|201,202]" open[184,204|185,188|202,203]/ text[204,205] end=205
```

## parses: tree

```
Document[0,205]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,103] name="img" selfClosing name[1,4] content[103,103] startTag[0,103]
        attributes[0]: Attribute[5,87] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[5,24] value[26,86]
        attributes[1]: Attribute[88,101] name="src" value="./1.jpg" name[88,91] value[93,100]
      childNodes[1]: Text[103,104] value="\n"
      childNodes[2]: Element[104,124] name="img" selfClosing name[105,108] content[124,124] startTag[104,124]
        attributes: Attribute[109,122] name="src" value="./1.jpg" name[109,112] value[114,121]
      childNodes[3]: Element[124,144] name="img" selfClosing name[125,128] content[144,144] startTag[124,144]
        attributes: Attribute[129,142] name="src" value="./1.jpg" name[129,132] value[134,141]
      childNodes[4]: Element[144,164] name="img" selfClosing name[145,148] content[164,164] startTag[144,164]
        attributes: Attribute[149,162] name="src" value="./1.jpg" name[149,152] value[154,161]
      childNodes[5]: Element[164,184] name="img" selfClosing name[165,168] content[184,184] startTag[164,184]
        attributes: Attribute[169,182] name="src" value="./1.jpg" name[169,172] value[174,181]
      childNodes[6]: Element[184,204] name="img" selfClosing name[185,188] content[204,204] startTag[184,204]
        attributes: Attribute[189,202] name="src" value="./1.jpg" name[189,192] value[194,201]
      childNodes[7]: Text[204,205] value="\n"
```

## parses: errors

```
warning[0,103]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
  src="./1.jpg"
/>
<img src="./1.jpg" /><img src="./1.jpg" /><img src="./1.jpg" /><img
  src="./1.jpg"
/><img src="./1.jpg" />

```

## prints {"mode":"minify"}: code

```
<img long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value src=./1.jpg>
<img src=./1.jpg><img src=./1.jpg><img src=./1.jpg><img src=./1.jpg><img src=./1.jpg>

```

## prints {"mode":"copy"}: code

```
<img long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value" src="./1.jpg"/>
<img src="./1.jpg"/><img src="./1.jpg"/><img src="./1.jpg"/><img src="./1.jpg"/><img src="./1.jpg"/>

```
