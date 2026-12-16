## tokenizes: tokens

```
open[0,5|1,4] text[5,8] open[8,14|9,13] warning[14,23]:cdata-in-html-content comment[14,57|16,56|14,16]<! text[57,73] close[73,77|75,76] text[77,81] close[81,88|83,87] text[88,89] close[89,95|91,94] text[95,96] open[96,101|97,100] text[101,104] open[104,109|105,108] warning[109,118]:cdata-in-html-content comment[109,152|111,151|109,111]<! text[152,168] close[168,172|170,171] text[172,176] close[176,182|178,181] text[182,183] close[183,189|185,188] text[189,191] open[191,196|192,195] text[196,202] warning[202,211]:cdata-in-html-content comment[202,241|204,240|202,204]<! text[241,246] close[246,252|248,251] text[252,253] end=253
```

## parses: tree

```
Document[0,253]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,95] name="div" name[1,4] content[5,89] startTag[0,5] endTag[89,95]
        childNodes[0]: Text[5,8] value="\n  "
        childNodes[1]: Element[8,88] name="span" name[9,13] content[14,81] startTag[8,14] endTag[81,88]
          childNodes[0]: Comment[14,57] value="[CDATA[\n  keep   this indentation\n    <b"
          childNodes[1]: Text[57,81] value="and these spaces\n]]>"
        childNodes[2]: Text[88,89] value="\n"
      childNodes[1]: Text[95,96] value="\n"
      childNodes[2]: Element[96,189] name="div" name[97,100] content[101,183] startTag[96,101] endTag[183,189]
        childNodes[0]: Text[101,104] value="\n  "
        childNodes[1]: Element[104,182] name="div" name[105,108] content[109,176] startTag[104,109] endTag[176,182]
          childNodes[0]: Comment[109,152] value="[CDATA[\n  keep   this indentation\n    <b"
          childNodes[1]: Text[152,176] value="and these spaces\n]]>"
        childNodes[2]: Text[182,183] value="\n"
      childNodes[3]: Text[189,191] value="\n\n"
      childNodes[4]: Element[191,252] name="pre" name[192,195] content[196,246] startTag[191,196] endTag[246,252]
        childNodes[0]: Text[196,202] value="before"
        childNodes[1]: Comment[202,241] value="[CDATA[\n  keep   this indentation\n]]"
        childNodes[2]: Text[241,246] value="after"
      childNodes[5]: Text[252,253] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[14,23]:cdata-in-html-content warning[73,77]:unexpected-end-tag warning[109,118]:cdata-in-html-content warning[168,172]:unexpected-end-tag warning[202,211]:cdata-in-html-content
```

## prints {"mode":"beautify"}: code

```
<div>
  <span><![CDATA[
  keep   this indentation
    <b>and these spaces</b>
]]></span>
</div>
<div>
  <div><![CDATA[
  keep   this indentation
    <b>and these spaces</b>
]]></div>
</div>

<pre>before<![CDATA[
  keep   this indentation
]]>after</pre>

```

## prints {"mode":"minify"}: code

```
<div>
  <span>and these spaces
]]></span>
</div>
<div>
  <div>and these spaces
]]></div>
</div>

<pre>beforeafter</pre>

```

## prints {"mode":"copy"}: code

```
<div>
  <span><![CDATA[
  keep   this indentation
    <b>and these spaces</b>
]]></span>
</div>
<div>
  <div><![CDATA[
  keep   this indentation
    <b>and these spaces</b>
]]></div>
</div>

<pre>before<![CDATA[
  keep   this indentation
]]>after</pre>

```
