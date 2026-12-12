## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,101|91,92|101,102]" open[0,103|1,4] text[103,108] open[108,114|109,113] text[114,123] open[123,130|124,129] close[130,138|132,137] text[138,147] attr[163,165|167,208|166,167|208,209]" attr[210,212|214,216|213,214|216,217]" attr[218,220|222,224|221,222|224,225]" attr[226,228|230,232|229,230|232,233]" attr[234,236|238,240|237,238|240,241]" attr[242,255|257,271|256,257|271,272]" open[147,273|148,162] text[273,286] attr[292,298|300,301|299,300|301,302]" attr[303,313|315,322|314,315|322,323]" attr[324,336|338,339|337,338|339,340]" open[286,343|287,291|341,342]/ text[343,356] attr[362,368|370,371|369,370|371,372]" attr[373,383|385,392|384,385|392,393]" open[356,396|357,361|394,395]/ text[396,405] close[405,422|407,421] text[422,427] close[427,434|429,433] text[434,439] attr[445,446|448,464|447,448|464,465]" attr[466,470|472,519|471,472|519,520]" open[439,522|440,444|520,521]/ text[522,523] close[523,529|525,528] text[529,530] end=530
```

## parses: tree

```
Document[0,530]
  childNodes: Element[0,529] name="svg" name[1,4] content[103,523] startTag[0,103] endTag[523,529]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,102] name="viewBox" value="0 0 48 48" name[83,90] value[92,101]
    childNodes[0]: Text[103,108] value="\n    "
    childNodes[1]: Element[108,434] name="defs" name[109,113] content[114,427] startTag[108,114] endTag[427,434]
      childNodes[0]: Text[114,123] value="\n        "
      childNodes[1]: Element[123,138] name="style" name[124,129] content[130,130] startTag[123,130] endTag[130,138]
      childNodes[2]: Text[138,147] value="\n        "
      childNodes[3]: Element[147,422] name="linearGradient" name[148,162] content[273,405] startTag[147,273] endTag[405,422]
        attributes[0]: Attribute[163,209] name="id" value="file-name_svg__file-name_svg__original-id" name[163,165] value[167,208]
        attributes[1]: Attribute[210,217] name="x1" value="12" name[210,212] value[214,216]
        attributes[2]: Attribute[218,225] name="y1" value="-1" name[218,220] value[222,224]
        attributes[3]: Attribute[226,233] name="x2" value="33" name[226,228] value[230,232]
        attributes[4]: Attribute[234,241] name="y2" value="46" name[234,236] value[238,240]
        attributes[5]: Attribute[242,272] name="gradientUnits" value="userSpaceOnUse" name[242,255] value[257,271]
        childNodes[0]: Text[273,286] value="\n            "
        childNodes[1]: Element[286,343] name="stop" selfClosing name[287,291] content[343,343] startTag[286,343]
          attributes[0]: Attribute[292,302] name="offset" value="0" name[292,298] value[300,301]
          attributes[1]: Attribute[303,323] name="stop-color" value="#6b5aed" name[303,313] value[315,322]
          attributes[2]: Attribute[324,340] name="stop-opacity" value="0" name[324,336] value[338,339]
        childNodes[2]: Text[343,356] value="\n            "
        childNodes[3]: Element[356,396] name="stop" selfClosing name[357,361] content[396,396] startTag[356,396]
          attributes[0]: Attribute[362,372] name="offset" value="1" name[362,368] value[370,371]
          attributes[1]: Attribute[373,393] name="stop-color" value="#6b5aed" name[373,383] value[385,392]
        childNodes[4]: Text[396,405] value="\n        "
      childNodes[4]: Text[422,427] value="\n    "
    childNodes[2]: Text[434,439] value="\n    "
    childNodes[3]: Element[439,522] name="path" selfClosing name[440,444] content[522,522] startTag[439,522]
      attributes[0]: Attribute[445,465] name="d" value="M46 24a21.9 21.9" name[445,446] value[448,464]
      attributes[1]: Attribute[466,520] name="fill" value="url(#file-name_svg__file-name_svg__original-id)" name[466,470] value[472,519]
    childNodes[4]: Text[522,523] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="0 0 48 48"
>
    <defs>
        <style></style>
        <linearGradient
  id="file-name_svg__file-name_svg__original-id" x1="12" y1="-1" x2="33" y2="46"
  gradientUnits="userSpaceOnUse"
>
            <stop offset="0" stop-color="#6b5aed" stop-opacity="0"/>
            <stop offset="1" stop-color="#6b5aed"/>
        </linearGradient>
    </defs>
    <path
  d="M46 24a21.9 21.9" fill="url(#file-name_svg__file-name_svg__original-id)"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 48 48">
    <defs>
        <style/>
        <linearGradient id="file-name_svg__file-name_svg__original-id" x1="12" y1="-1" x2="33" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#6b5aed" stop-opacity="0"/>
            <stop offset="1" stop-color="#6b5aed"/>
        </linearGradient>
    </defs>
    <path d="M46 24a21.9 21.9" fill="url(#file-name_svg__file-name_svg__original-id)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true}: code

```
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><defs><style/><linearGradient gradientUnits="userSpaceOnUse" id="file-name_svg__file-name_svg__original-id" x1="12" x2="33" y1="-1" y2="46"><stop offset="0" stop-color="#6b5aed" stop-opacity="0"/><stop offset="1" stop-color="#6b5aed"/></linearGradient></defs><path d="M46 24a21.9 21.9" fill="url(#file-name_svg__file-name_svg__original-id)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 48 48">
    <defs>
        <style></style>
        <linearGradient id="file-name_svg__file-name_svg__original-id" x1="12" y1="-1" x2="33" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#6b5aed" stop-opacity="0" />
            <stop offset="1" stop-color="#6b5aed" />
        </linearGradient>
    </defs>
    <path d="M46 24a21.9 21.9" fill="url(#file-name_svg__file-name_svg__original-id)"/>
</svg>

```
