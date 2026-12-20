## tokenizes: tokens

```
open[0,6|1,2] text[6,40] open[40,48|41,42] open[48,58|49,50] open[58,61|59,60] text[61,76] close[76,80|78,79] close[80,89|82,83] close[89,96|91,92] text[96,97] close[97,102|99,100] text[102,104] open[104,110|105,106] text[110,144] attr[149,153|155,184|154,155|184,185]" open[144,191|145,146] open[191,201|192,193] open[201,204|202,203] text[204,219] close[219,223|221,222] close[223,232|225,226] close[232,239|234,235] text[239,240] close[240,245|242,243] text[245,247] open[247,253|248,249] text[253,287] attr[292,296|298,327|297,298|327,328]" attr[331,336|338,367|337,338|367,368]" attr[371,376|378,407|377,378|407,408]" attr[411,416|418,447|417,418|447,448]" attr[451,456|458,487|457,458|487,488]" open[287,494|288,289] open[494,504|495,496] open[504,507|505,506] text[507,522] close[522,526|524,525] close[526,535|528,529] close[535,542|537,538] text[542,543] close[543,548|545,546] text[548,549] end=549
```

## parses: tree

```
Document[0,549]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,102] name="p" name[1,2] content[6,97] startTag[0,6] endTag[97,102]
        childNodes[0]: Text[6,40] value="Want to write us a letter? Use our"
        childNodes[1]: Element[40,61] name="a" name[41,42] content[48,61] startTag[40,48]
          childNodes: Element[48,61] name="b" name[49,50] content[58,61] startTag[48,58]
        childNodes[2]: Element[0,89] name="b"
          childNodes: Element[58,80] name="a" name[59,60] content[61,76] startTag[58,61] endTag[76,80]
            childNodes: Text[61,76] value="mailing address"
        childNodes[3]: Text[96,97] value="."
      childNodes[1]: Text[102,104] value="\n\n"
      childNodes[2]: Element[104,245] name="p" name[105,106] content[110,240] startTag[104,110] endTag[240,245]
        childNodes[0]: Text[110,144] value="Want to write us a letter? Use our"
        childNodes[1]: Element[144,204] name="a" name[145,146] content[191,204] startTag[144,191]
          attributes: Attribute[149,185] name="href" value="contacts.html#Mailing_address" name[149,153] value[155,184]
          childNodes: Element[191,204] name="b" name[192,193] content[201,204] startTag[191,201]
        childNodes[2]: Element[0,232] name="b"
          childNodes: Element[201,223] name="a" name[202,203] content[204,219] startTag[201,204] endTag[219,223]
            childNodes: Text[204,219] value="mailing address"
        childNodes[3]: Text[239,240] value="."
      childNodes[3]: Text[245,247] value="\n\n"
      childNodes[4]: Element[247,548] name="p" name[248,249] content[253,543] startTag[247,253] endTag[543,548]
        childNodes[0]: Text[253,287] value="Want to write us a letter? Use our"
        childNodes[1]: Element[287,507] name="a" name[288,289] content[494,507] startTag[287,494]
          attributes[0]: Attribute[292,328] name="href" value="contacts.html#Mailing_address" name[292,296] value[298,327]
          attributes[1]: Attribute[331,368] name="href1" value="contacts.html#Mailing_address" name[331,336] value[338,367]
          attributes[2]: Attribute[371,408] name="href2" value="contacts.html#Mailing_address" name[371,376] value[378,407]
          attributes[3]: Attribute[411,448] name="href3" value="contacts.html#Mailing_address" name[411,416] value[418,447]
          attributes[4]: Attribute[451,488] name="href4" value="contacts.html#Mailing_address" name[451,456] value[458,487]
          childNodes: Element[494,507] name="b" name[495,496] content[504,507] startTag[494,504]
        childNodes[2]: Element[0,535] name="b"
          childNodes: Element[504,526] name="a" name[505,506] content[507,522] startTag[504,507] endTag[522,526]
            childNodes: Text[507,522] value="mailing address"
        childNodes[3]: Text[542,543] value="."
      childNodes[5]: Text[548,549] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[58,61]:unexpected-start-tag-implies-end-tag warning[58,61]:adoption-agency-1.3 warning[89,96]:unexpected-end-tag warning[201,204]:unexpected-start-tag-implies-end-tag warning[201,204]:adoption-agency-1.3 warning[232,239]:unexpected-end-tag warning[504,507]:unexpected-start-tag-implies-end-tag warning[504,507]:adoption-agency-1.3 warning[535,542]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<p
  >Want to write us a letter? Use our<a><b></b></a
  ><b><a>mailing address</a></b>.</p
>

<p
  >Want to write us a letter? Use our<a href="contacts.html#Mailing_address"
    ><b></b></a
  ><b><a>mailing address</a></b>.</p
>

<p
  >Want to write us a letter? Use our<a
    href="contacts.html#Mailing_address"
    href1="contacts.html#Mailing_address"
    href2="contacts.html#Mailing_address"
    href3="contacts.html#Mailing_address"
    href4="contacts.html#Mailing_address"
    ><b></b></a
  ><b><a>mailing address</a></b>.</p
>

```

## prints {"mode":"minify"}: code

```
<p>Want to write us a letter? Use our<a><b></b></a><b><a>mailing address</a></b>.</p>

<p>Want to write us a letter? Use our<a href=contacts.html#Mailing_address><b></b></a><b><a>mailing address</a></b>.</p>

<p>Want to write us a letter? Use our<a href=contacts.html#Mailing_address href1=contacts.html#Mailing_address href2=contacts.html#Mailing_address href3=contacts.html#Mailing_address href4=contacts.html#Mailing_address><b></b></a><b><a>mailing address</a></b>.</p>

```

## prints {"mode":"copy"}: code

```
<p
  >Want to write us a letter? Use our<a
    ><b
      ><a>mailing address</a></b
    ></a
  >.</p
>

<p
  >Want to write us a letter? Use our<a
  href="contacts.html#Mailing_address"
    ><b
      ><a>mailing address</a></b
    ></a
  >.</p
>

<p
  >Want to write us a letter? Use our<a
  href="contacts.html#Mailing_address"
  href1="contacts.html#Mailing_address"
  href2="contacts.html#Mailing_address"
  href3="contacts.html#Mailing_address"
  href4="contacts.html#Mailing_address"
    ><b
      ><a>mailing address</a></b
    ></a
  >.</p
>

```
