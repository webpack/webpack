## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] open[36,45|37,44] text[45,52] attr[68,72|74,84|73,74|84,85]" attr[94,100|102,131|101,102|131,132]" attr[141,146|148,177|147,148|177,178]" open[52,187|53,59|185,186]/ text[187,194] attr[207,210|212,220|211,212|220,221]" attr[230,236|238,265|237,238|265,266]" attr[275,278|280,284|279,280|284,285]" attr[294,299|301,304|300,301|304,305]" attr[314,320|322,325|321,322|325,326]" attr[335,342|344,348|343,344|348,349]" open[194,358|195,198|356,357]/ text[358,363] close[363,373|365,372] text[373,376] close[376,383|378,382] text[383,384] close[384,391|386,390] text[391,392] end=392
```

## parses: tree

```
Document[0,392]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,392] name="html" name[17,21] content[22,392] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[25,392] name="body" name[26,30] content[31,392] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,373] name="picture" name[37,44] content[45,363] startTag[36,45] endTag[363,373]
        childNodes[0]: Text[45,52] value="\n      "
        childNodes[1]: Element[52,187] name="source" selfClosing name[53,59] content[187,187] startTag[52,187]
          attributes[0]: Attribute[68,85] name="type" value="image/avif" name[68,72] value[74,84]
          attributes[1]: Attribute[94,132] name="srcset" value="hero.avif 1x, hero@2x.avif 2x" name[94,100] value[102,131]
          attributes[2]: Attribute[141,178] name="sizes" value="(min-width: 60em) 50vw, 100vw" name[141,146] value[148,177]
        childNodes[2]: Text[187,194] value="\n      "
        childNodes[3]: Element[194,358] name="img" selfClosing name[195,198] content[358,358] startTag[194,358]
          attributes[0]: Attribute[207,221] name="src" value="hero.jpg" name[207,210] value[212,220]
          attributes[1]: Attribute[230,266] name="srcset" value="hero.jpg 1x, hero@2x.jpg 2x" name[230,236] value[238,265]
          attributes[2]: Attribute[275,285] name="alt" value="demo" name[275,278] value[280,284]
          attributes[3]: Attribute[294,305] name="width" value="640" name[294,299] value[301,304]
          attributes[4]: Attribute[314,326] name="height" value="360" name[314,320] value[322,325]
          attributes[5]: Attribute[335,349] name="loading" value="lazy" name[335,342] value[344,348]
        childNodes[4]: Text[358,363] value="\n    "
      childNodes[2]: Text[373,392] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <body>
    <picture>
      <source
        type="image/avif"
        srcset="hero.avif 1x, hero@2x.avif 2x"
        sizes="(min-width: 60em) 50vw, 100vw"
      />
      <img
        src="hero.jpg"
        srcset="hero.jpg 1x, hero@2x.jpg 2x"
        alt="demo"
        width="640"
        height="360"
        loading="lazy"
      />
    </picture>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
    <picture>
      <source type=image/avif srcset="hero.avif 1x,hero@2x.avif 2x" sizes="(min-width: 60em) 50vw,100vw">
      <img src=hero.jpg srcset="hero.jpg 1x,hero@2x.jpg 2x" alt=demo width=640 height=360 loading=lazy>
    </picture>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html>
  <body>
    <picture>
      <source
        type="image/avif"
        srcset="hero.avif 1x, hero@2x.avif 2x"
        sizes="(min-width: 60em) 50vw, 100vw"
      />
      <img
        src="hero.jpg"
        srcset="hero.jpg 1x, hero@2x.jpg 2x"
        alt="demo"
        width="640"
        height="360"
        loading="lazy"
      />
    </picture>
  </body>
</html>

```
