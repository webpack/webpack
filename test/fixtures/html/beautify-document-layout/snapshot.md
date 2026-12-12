## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[18,23|25,43|24,25|43,44]" attr[45,50|52,68|51,52|68,69]" attr[70,80|82,96|81,82|96,97]" open[15,98|16,17] text[98,104] open[104,107|105,106] text[107,112] close[112,116|114,115] text[116,117] close[117,121|119,120] attr[126,131|133,151|132,133|151,152]" attr[153,158|160,176|159,160|176,177]" open[121,178|122,125] text[178,192] close[192,198|194,197] attr[206,215|217,235|216,217|235,236]" open[198,237|199,205] text[237,267] close[267,276|269,275] attr[283,291|-1,-1] attr[292,301|302,320] open[276,321|277,282] attr[324,328|329,331] open[321,332|322,323] text[332,336] close[336,340|338,339] text[340,341] end=341
```

## parses: tree

```
Document[0,341]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,121] name="p" name[16,17] content[98,117] startTag[15,98] endTag[117,121]
        attributes[0]: Attribute[18,44] name="class" value="first second third" name[18,23] value[25,43]
        attributes[1]: Attribute[45,69] name="title" value="a quoted > value" name[45,50] value[52,68]
        attributes[2]: Attribute[70,97] name="data-lines" value="first\n  second" name[70,80] value[82,96]
        childNodes[0]: Text[98,104] value="Hello "
        childNodes[1]: Element[104,116] name="b" name[105,106] content[107,112] startTag[104,107] endTag[112,116]
          childNodes: Text[107,112] value="world"
        childNodes[2]: Text[116,117] value="!"
      childNodes[1]: Element[121,198] name="pre" name[122,125] content[178,192] startTag[121,178] endTag[192,198]
        attributes[0]: Attribute[126,152] name="class" value="first second third" name[126,131] value[133,151]
        attributes[1]: Attribute[153,177] name="title" value="a long attribute" name[153,158] value[160,176]
        childNodes: Text[178,192] value="first\n  second"
      childNodes[2]: Element[198,276] name="script" name[199,205] content[237,267] startTag[198,237] endTag[267,276]
        attributes: Attribute[206,236] name="data-name" value="first second third" name[206,215] value[217,235]
        childNodes: Text[237,267] value="const text = `first\n  second`;"
      childNodes[3]: Element[276,321] name="input" selfClosing name[277,282] content[321,321] startTag[276,321]
        attributes[0]: Attribute[283,291] name="disabled" name[283,291]
        attributes[1]: Attribute[292,320] name="data-name" value="first-second-third" name[292,301] value[302,320]
      childNodes[4]: Element[321,340] name="a" name[322,323] content[332,336] startTag[321,332] endTag[336,340]
        attributes: Attribute[324,331] name="href" value="x/" name[324,328] value[329,331]
        childNodes: Text[332,336] value="text"
      childNodes[5]: Text[340,341] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p class="first second third" title="a quoted > value" data-lines="first
  second">Hello <b>world</b>!</p><pre class="first second third" title="a long attribute">first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input disabled data-name=first-second-third><a href=x/>text</a>

```

## prints {"mode":"minify"}: code

```
<!doctype html><p class="first second third" title="a quoted > value" data-lines="first
  second">Hello <b>world</b>!<pre class="first second third" title="a long attribute">first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input disabled data-name=first-second-third><a href=x/>text</a>

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4}: code

```
<!doctype html><p
    class="first second third"
    title="a quoted > value"
    data-lines="first
  second"
>Hello <b>world</b>!</p><pre
    class="first second third"
    title="a long attribute"
>first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input
    disabled
    data-name=first-second-third
><a href=x/>text</a>

```

## prints {"mode":"minify","printWidth":10,"tabWidth":8}: code

```
<!doctype html><p class="first second third" title="a quoted > value" data-lines="first
  second">Hello <b>world</b>!<pre class="first second third" title="a long attribute">first
  second</pre><script data-name="first second third">const text = `first
  second`;</script><input disabled data-name=first-second-third><a href=x/>text</a>

```
