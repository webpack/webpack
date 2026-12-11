## tokenizes: tokens

```
attr[8,27|29,89|28,29|89,90]" open[0,91|1,7] text[91,100] close[100,109|102,108] text[109,110] attr[117,136|138,198|137,138|198,199]" open[110,200|111,116] text[200,216] close[216,224|218,223] text[224,225] open[225,233|226,232] text[233,242] close[242,251|244,250] text[251,252] open[252,259|253,258] text[259,275] close[275,283|277,282] text[283,284] end=284
```

## parses: tree

```
Document[0,284]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,109] name="script" name[1,7] content[91,100] startTag[0,91] endTag[100,109]
        attributes: Attribute[8,90] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[8,27] value[29,89]
        childNodes: Text[91,100] value="\nalert(1)"
      childNodes[1]: Text[109,110] value="\n"
      childNodes[2]: Element[110,224] name="style" name[111,116] content[200,216] startTag[110,200] endTag[216,224]
        attributes: Attribute[117,199] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[117,136] value[138,198]
        childNodes: Text[200,216] value="\n.a{color: #f00}"
      childNodes[3]: Text[224,225] value="\n"
      childNodes[4]: Element[225,251] name="script" name[226,232] content[233,242] startTag[225,233] endTag[242,251]
        childNodes: Text[233,242] value="\nalert(1)"
      childNodes[5]: Text[251,252] value="\n"
      childNodes[6]: Element[252,283] name="style" name[253,258] content[259,275] startTag[252,259] endTag[275,283]
        childNodes: Text[259,275] value="\n.a{color: #f00}"
      childNodes[7]: Text[283,284] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,91]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
>
alert(1)</script>
<style
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
>
.a{color: #f00}</style>
<script>
alert(1)</script>
<style>
.a{color: #f00}</style>

```

## prints {"mode":"minify"}: code

```
<script long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value>
alert(1)</script><style long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value>
.a{color: #f00}</style><script>
alert(1)</script><style>
.a{color: #f00}</style>
```

## prints {"mode":"copy"}: code

```
<script long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value">
alert(1)</script>
<style long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value">
.a{color: #f00}</style>
<script>
alert(1)</script>
<style>
.a{color: #f00}</style>

```
