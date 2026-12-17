## tokenizes: tokens

```
open[0,8|1,7] text[8,79] close[79,88|81,87] text[88,89] open[89,97|90,96] text[97,170] close[170,179|172,178] text[179,180] open[180,185|181,184] text[185,186] open[186,194|187,193] text[194,265] close[265,274|267,273] open[274,282|275,281] text[282,353] close[353,362|355,361] text[362,363] close[363,369|365,368] text[369,370] open[370,375|371,374] text[375,376] open[376,384|377,383] text[384,455] close[455,464|457,463] text[464,465] open[465,473|466,472] text[473,544] close[544,553|546,552] text[553,554] close[554,560|556,559] text[560,561] attr[568,571|573,583|572,573|583,584]" open[561,585|562,567] attr[592,596|597,606] attr[607,610|611,623] attr[624,631|632,634] attr[635,640|642,649|641,642|649,650]" open[585,651|586,591] attr[658,662|663,672] attr[673,676|677,689] attr[690,697|698,700] attr[701,706|708,715|707,708|715,716]" open[651,717|652,657] close[717,725|719,724] text[725,726] end=726
```

## parses: tree

```
Document[0,726]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,88] name="button" name[1,7] content[8,79] startTag[0,8] endTag[79,88]
        childNodes: Text[8,79] value="Click here! Click here! Click here! Click here! Click here! Click here!"
      childNodes[1]: Text[88,89] value="\n"
      childNodes[2]: Element[89,179] name="button" name[90,96] content[97,170] startTag[89,97] endTag[170,179]
        childNodes: Text[97,170] value="\nClick here! Click here! Click here! Click here! Click here! Click here!\n"
      childNodes[3]: Text[179,180] value="\n"
      childNodes[4]: Element[180,369] name="div" name[181,184] content[185,363] startTag[180,185] endTag[363,369]
        childNodes[0]: Text[185,186] value="\n"
        childNodes[1]: Element[186,274] name="button" name[187,193] content[194,265] startTag[186,194] endTag[265,274]
          childNodes: Text[194,265] value="Click here! Click here! Click here! Click here! Click here! Click here!"
        childNodes[2]: Element[274,362] name="button" name[275,281] content[282,353] startTag[274,282] endTag[353,362]
          childNodes: Text[282,353] value="Click here! Click here! Click here! Click here! Click here! Click here!"
        childNodes[3]: Text[362,363] value="\n"
      childNodes[5]: Text[369,370] value="\n"
      childNodes[6]: Element[370,560] name="div" name[371,374] content[375,554] startTag[370,375] endTag[554,560]
        childNodes[0]: Text[375,376] value="\n"
        childNodes[1]: Element[376,464] name="button" name[377,383] content[384,455] startTag[376,384] endTag[455,464]
          childNodes: Text[384,455] value="Click here! Click here! Click here! Click here! Click here! Click here!"
        childNodes[2]: Text[464,465] value="\n"
        childNodes[3]: Element[465,553] name="button" name[466,472] content[473,544] startTag[465,473] endTag[544,553]
          childNodes: Text[473,544] value="Click here! Click here! Click here! Click here! Click here! Click here!"
        childNodes[4]: Text[553,554] value="\n"
      childNodes[7]: Text[560,561] value="\n"
      childNodes[8]: Element[561,725] name="video" name[562,567] content[585,717] startTag[561,585] endTag[717,725]
        attributes: Attribute[568,584] name="src" value="brave.webm" name[568,571] value[573,583]
        childNodes[0]: Element[585,651] name="track" selfClosing name[586,591] content[651,651] startTag[585,651]
          attributes[0]: Attribute[592,606] name="kind" value="subtitles" name[592,596] value[597,606]
          attributes[1]: Attribute[607,623] name="src" value="brave.en.vtt" name[607,610] value[611,623]
          attributes[2]: Attribute[624,634] name="srclang" value="en" name[624,631] value[632,634]
          attributes[3]: Attribute[635,650] name="label" value="English" name[635,640] value[642,649]
        childNodes[1]: Element[651,717] name="track" selfClosing name[652,657] content[717,717] startTag[651,717]
          attributes[0]: Attribute[658,672] name="kind" value="subtitles" name[658,662] value[663,672]
          attributes[1]: Attribute[673,689] name="src" value="brave.en.vtt" name[673,676] value[677,689]
          attributes[2]: Attribute[690,700] name="srclang" value="en" name[690,697] value[698,700]
          attributes[3]: Attribute[701,716] name="label" value="English" name[701,706] value[708,715]
      childNodes[9]: Text[725,726] value="\n"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button
  >Click here! Click here! Click here! Click here! Click here! Click here!</button
>
<button>
Click here! Click here! Click here! Click here! Click here! Click here!
</button>
<div>
<button
    >Click here! Click here! Click here! Click here! Click here! Click here!</button
  ><button
    >Click here! Click here! Click here! Click here! Click here! Click here!</button
  >
</div>
<div>
<button
    >Click here! Click here! Click here! Click here! Click here! Click here!</button
  >
<button
    >Click here! Click here! Click here! Click here! Click here! Click here!</button
  >
</div>
<video src="brave.webm"
  ><track
    kind="subtitles"
    src="brave.en.vtt"
    srclang="en"
    label="English"
  /><track
    kind="subtitles"
    src="brave.en.vtt"
    srclang="en"
    label="English"
  /></video
>

```

## prints {"mode":"minify"}: code

```
<button>Click here! Click here! Click here! Click here! Click here! Click here!</button>
<button>
Click here! Click here! Click here! Click here! Click here! Click here!
</button>
<div>
<button>Click here! Click here! Click here! Click here! Click here! Click here!</button><button>Click here! Click here! Click here! Click here! Click here! Click here!</button>
</div>
<div>
<button>Click here! Click here! Click here! Click here! Click here! Click here!</button>
<button>Click here! Click here! Click here! Click here! Click here! Click here!</button>
</div>
<video src=brave.webm><track kind=subtitles src=brave.en.vtt srclang=en label=English><track kind=subtitles src=brave.en.vtt srclang=en label=English></video>

```

## prints {"mode":"copy"}: code

```
<button>Click here! Click here! Click here! Click here! Click here! Click here!</button>
<button>
Click here! Click here! Click here! Click here! Click here! Click here!
</button>
<div>
<button>Click here! Click here! Click here! Click here! Click here! Click here!</button><button>Click here! Click here! Click here! Click here! Click here! Click here!</button>
</div>
<div>
<button>Click here! Click here! Click here! Click here! Click here! Click here!</button>
<button>Click here! Click here! Click here! Click here! Click here! Click here!</button>
</div>
<video src="brave.webm"><track kind=subtitles src=brave.en.vtt srclang=en label="English"><track kind=subtitles src=brave.en.vtt srclang=en label="English"></video>

```
