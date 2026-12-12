## tokenizes: tokens

```
attr[3,8|10,36|9,10|36,37]" attr[38,47|49,68|48,49|68,69]" open[0,70|1,2] text[70,75] attr[81,86|88,91|87,88|91,92]" attr[93,94|96,129|95,96|129,130]" attr[131,140|142,159|141,142|159,160]" open[75,161|76,80] text[161,166] attr[184,186|188,192|187,188|192,193]" attr[194,207|209,218|208,209|218,219]" attr[220,224|226,231|225,226|231,232]" attr[233,237|239,242|238,239|242,243]" attr[244,246|248,252|247,248|252,253]" attr[254,259|261,273|260,261|273,274]" attr[275,278|280,284|279,280|284,285]" attr[286,297|299,300|298,299|300,301]" open[166,303|167,183|301,302]/ text[303,308] attr[326,328|330,334|329,330|334,335]" attr[336,349|351,360|350,351|360,361]" attr[362,366|368,373|367,368|373,374]" attr[375,379|381,385|380,381|385,386]" attr[387,389|391,394|390,391|394,395]" attr[396,401|403,411|402,403|411,412]" attr[413,416|418,422|417,418|422,423]" attr[424,435|437,438|436,437|438,439]" open[308,441|309,325|439,440]/ text[441,446] close[446,453|448,452] text[453,454] close[454,458|456,457] text[458,459] end=459
```

## parses: tree

```
Document[0,459]
  childNodes: Element[0,458] name="g" name[1,2] content[70,454] startTag[0,70] endTag[454,458]
    attributes[0]: Attribute[3,37] name="xmlns" value="http://www.w3.org/2000/svg" name[3,8] value[10,36]
    attributes[1]: Attribute[38,69] name="transform" value="translate(130, 112)" name[38,47] value[49,68]
    childNodes[0]: Text[70,75] value="\n    "
    childNodes[1]: Element[75,453] name="path" name[76,80] content[161,446] startTag[75,161] endTag[446,453]
      attributes[0]: Attribute[81,92] name="class" value="st1" name[81,86] value[88,91]
      attributes[1]: Attribute[93,130] name="d" value="M27,0h-37v64C-10,64,27,64.2,27,0z" name[93,94] value[96,129]
      attributes[2]: Attribute[131,160] name="transform" value="scale(0.811377 1)" name[131,140] value[142,159]
      childNodes[0]: Text[161,166] value="\n    "
      childNodes[1]: Element[166,303] name="animateTransform" selfClosing name[167,183] content[303,303] startTag[166,303]
        attributes[0]: Attribute[184,193] name="id" value="t_1s" name[184,186] value[188,192]
        attributes[1]: Attribute[194,219] name="attributeName" value="transform" name[194,207] value[209,218]
        attributes[2]: Attribute[220,232] name="type" value="scale" name[220,224] value[226,231]
        attributes[3]: Attribute[233,243] name="from" value="1 1" name[233,237] value[239,242]
        attributes[4]: Attribute[244,253] name="to" value="-1 1" name[244,246] value[248,252]
        attributes[5]: Attribute[254,274] name="begin" value="0s; t_2s.end" name[254,259] value[261,273]
        attributes[6]: Attribute[275,285] name="dur" value="0.5s" name[275,278] value[280,284]
        attributes[7]: Attribute[286,301] name="repeatCount" value="0" name[286,297] value[299,300]
      childNodes[2]: Text[303,308] value="\n    "
      childNodes[3]: Element[308,441] name="animateTransform" selfClosing name[309,325] content[441,441] startTag[308,441]
        attributes[0]: Attribute[326,335] name="id" value="t_2s" name[326,328] value[330,334]
        attributes[1]: Attribute[336,361] name="attributeName" value="transform" name[336,349] value[351,360]
        attributes[2]: Attribute[362,374] name="type" value="scale" name[362,366] value[368,373]
        attributes[3]: Attribute[375,386] name="from" value="-1 1" name[375,379] value[381,385]
        attributes[4]: Attribute[387,395] name="to" value="1 1" name[387,389] value[391,394]
        attributes[5]: Attribute[396,412] name="begin" value="t_1s.end" name[396,401] value[403,411]
        attributes[6]: Attribute[413,423] name="dur" value="0.5s" name[413,416] value[418,422]
        attributes[7]: Attribute[424,439] name="repeatCount" value="0" name[424,435] value[437,438]
      childNodes[4]: Text[441,446] value="\n    "
    childNodes[2]: Text[453,454] value="\n"
```

## prints {"mode":"beautify"}: code

```
<g xmlns="http://www.w3.org/2000/svg" transform="translate(130, 112)">
    <path
  class="st1" d="M27,0h-37v64C-10,64,27,64.2,27,0z"
  transform="scale(0.811377 1)"
>
    <animateTransform
  id="t_1s" attributeName="transform" type="scale" from="1 1" to="-1 1"
  begin="0s; t_2s.end" dur="0.5s" repeatCount="0"
/>
    <animateTransform
  id="t_2s" attributeName="transform" type="scale" from="-1 1" to="1 1"
  begin="t_1s.end" dur="0.5s" repeatCount="0"
/>
    </path>
</g>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"sortAttributes":true}: code

```
<g transform="translate(130 112)" xmlns="http://www.w3.org/2000/svg"><path transform="scale(.811377 1)" class="st1" d="M27 0h-37v64s37 .2 37-64z">
    <animateTransform attributeName="transform" begin="0s; t_2s.end" dur="0.5s" from="1 1" id="t_1s" repeatCount="0" to="-1 1" type="scale"/>
    <animateTransform attributeName="transform" begin="t_1s.end" dur="0.5s" from="-1 1" id="t_2s" repeatCount="0" to="1 1" type="scale"/>
    </path></g>
```

## prints {"mode":"minify"}: code

```
<g xmlns="http://www.w3.org/2000/svg" transform="translate(130, 112)">
    <path class="st1" d="M27,0h-37v64C-10,64,27,64.2,27,0z" transform="scale(0.811377 1)">
    <animateTransform id="t_1s" attributeName="transform" type="scale" from="1 1" to="-1 1" begin="0s; t_2s.end" dur="0.5s" repeatCount="0"/>
    <animateTransform id="t_2s" attributeName="transform" type="scale" from="-1 1" to="1 1" begin="t_1s.end" dur="0.5s" repeatCount="0"/>
    </path>
</g>
```

## prints {"mode":"copy"}: code

```
<g xmlns="http://www.w3.org/2000/svg" transform="translate(130, 112)">
    <path class="st1" d="M27,0h-37v64C-10,64,27,64.2,27,0z" transform="scale(0.811377 1)">
    <animateTransform id="t_1s" attributeName="transform" type="scale" from="1 1" to="-1 1" begin="0s; t_2s.end" dur="0.5s" repeatCount="0"/>
    <animateTransform id="t_2s" attributeName="transform" type="scale" from="-1 1" to="1 1" begin="t_1s.end" dur="0.5s" repeatCount="0"/>
    </path>
</g>

```
