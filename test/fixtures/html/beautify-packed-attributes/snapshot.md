## tokenizes: tokens

```
attr[9,11|12,19] attr[20,25|27,34|26,27|34,35]" attr[36,46|47,52] attr[53,64|65,69] attr[70,80|81,86] attr[87,96|98,123|97,98|123,124]" open[0,125|1,8] text[125,131] open[131,134|132,133] text[134,138] close[138,142|140,141] text[142,147] close[147,157|149,156] text[157,158] open[158,163|159,162] attr[169,170|171,172] attr[173,174|175,176] attr[177,182|183,185] attr[186,192|193,195] attr[196,206|207,212] attr[213,224|225,229] open[163,232|164,168|230,231]/ close[232,238|234,237] text[238,239] open[239,244|240,243] text[244,277] close[277,283|279,282] text[283,284] end=284
```

## parses: tree

```
Document[0,284]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,157] name="section" name[1,8] content[125,147] startTag[0,125] endTag[147,157]
        attributes[0]: Attribute[9,19] name="id" value="example" name[9,11] value[12,19]
        attributes[1]: Attribute[20,35] name="class" value="one two" name[20,25] value[27,34]
        attributes[2]: Attribute[36,52] name="data-first" value="alpha" name[36,46] value[47,52]
        attributes[3]: Attribute[53,69] name="data-second" value="beta" name[53,64] value[65,69]
        attributes[4]: Attribute[70,86] name="data-third" value="gamma" name[70,80] value[81,86]
        attributes[5]: Attribute[87,124] name="data-note" value="keep these words together" name[87,96] value[98,123]
        childNodes[0]: Text[125,131] value="first "
        childNodes[1]: Element[131,142] name="b" name[132,133] content[134,138] startTag[131,134] endTag[138,142]
          childNodes: Text[134,138] value="bold"
        childNodes[2]: Text[142,147] value=" last"
      childNodes[1]: Text[157,158] value="\n"
      childNodes[2]: Element[158,238] name="svg" svg name[159,162] content[163,232] startTag[158,163] endTag[232,238]
        childNodes: Element[163,232] name="rect" svg name[164,168] content[232,232] startTag[163,232]
          attributes[0]: Attribute[169,172] name="x" value="1" name[169,170] value[171,172]
          attributes[1]: Attribute[173,176] name="y" value="2" name[173,174] value[175,176]
          attributes[2]: Attribute[177,185] name="width" value="30" name[177,182] value[183,185]
          attributes[3]: Attribute[186,195] name="height" value="40" name[186,192] value[193,195]
          attributes[4]: Attribute[196,212] name="data-first" value="alpha" name[196,206] value[207,212]
          attributes[5]: Attribute[213,229] name="data-second" value="beta" name[213,224] value[225,229]
      childNodes[3]: Text[238,239] value="\n"
      childNodes[4]: Element[239,283] name="pre" name[240,243] content[244,277] startTag[239,244] endTag[277,283]
        childNodes: Text[244,277] value="  keep this text\n    exactly here"
      childNodes[5]: Text[283,284] value="\n"
```

## parses: errors

```
warning[0,125]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<section
  id=example class="one two" data-first=alpha data-second=beta data-third=gamma
  data-note="keep these words together"
>first <b>bold</b> last</section>
<svg><rect x=1 y=2 width=30 height=40 data-first=alpha data-second=beta /></svg>
<pre>  keep this text
    exactly here</pre>

```

## prints {"mode":"minify"}: code

```
<section id=example class="one two" data-first=alpha data-second=beta data-third=gamma data-note="keep these words together">first <b>bold</b> last</section>
<svg><rect x=1 y=2 width=30 height=40 data-first=alpha data-second=beta /></svg>
<pre>  keep this text
    exactly here</pre>

```

## prints {"mode":"beautify","printWidth":40}: code

```
<section
  id=example class="one two"
  data-first=alpha data-second=beta
  data-third=gamma
  data-note="keep these words together"
>first <b>bold</b> last</section>
<svg><rect
  x=1 y=2 width=30 height=40
  data-first=alpha data-second=beta
/></svg>
<pre>  keep this text
    exactly here</pre>

```

## prints {"mode":"beautify","printWidth":120}: code

```
<section
  id=example class="one two" data-first=alpha data-second=beta data-third=gamma data-note="keep these words together"
>first <b>bold</b> last</section>
<svg><rect x=1 y=2 width=30 height=40 data-first=alpha data-second=beta /></svg>
<pre>  keep this text
    exactly here</pre>

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4}: code

```
<section
    id=example class="one two"
    data-first=alpha data-second=beta
    data-third=gamma
    data-note="keep these words together"
>first <b>bold</b> last</section>
<svg><rect
    x=1 y=2 width=30 height=40
    data-first=alpha data-second=beta
/></svg>
<pre>  keep this text
    exactly here</pre>

```

## prints {"mode":"copy"}: code

```
<section id=example class="one two" data-first=alpha data-second=beta data-third=gamma data-note="keep these words together">first <b>bold</b> last</section>
<svg><rect x=1 y=2 width=30 height=40 data-first=alpha data-second=beta /></svg>
<pre>  keep this text
    exactly here</pre>

```
