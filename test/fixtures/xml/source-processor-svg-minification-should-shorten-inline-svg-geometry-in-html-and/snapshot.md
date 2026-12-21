## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1|-1,-1] open[15,18|16,17] attr[23,30|32,49|31,32|49,50]" open[18,51|19,22] open[51,61|52,60] open[61,71|62,69|69,70]/ close[71,82|73,81] attr[88,89|91,111|90,91|111,112]" attr[113,122|124,150|123,124|150,151]" open[82,153|83,87|151,152]/ attr[159,164|165,175] attr[176,182|184,191|183,184|191,192]" open[153,193|154,158] close[193,200|195,199] close[200,206|202,205] open[206,212|207,211] attr[216,221|223,229|222,223|229,230]" open[212,231|213,215] text[231,232] close[232,237|234,236] close[237,244|239,243] attr[249,250|252,260|251,252|260,261]" attr[262,267|269,275|268,269|275,276]" open[244,277|245,248] close[277,283|279,282] end=283
```

## parses: tree

```
Document[0,283]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,283] name="p" name[16,17] content[18,283] startTag[15,18]
    childNodes[0]: Element[18,206] name="svg" name[19,22] content[51,200] startTag[18,51] endTag[200,206]
      attributes: Attribute[23,50] name="viewBox" value="000 000 0024.0 24" name[23,30] value[32,49]
      childNodes[0]: Element[51,82] name="metadata" name[52,60] content[61,71] startTag[51,61] endTag[71,82]
        childNodes: Element[61,71] name="rdf:RDF" selfClosing name[62,69] content[71,71] startTag[61,71]
      childNodes[1]: Element[82,153] name="path" selfClosing name[83,87] content[153,153] startTag[82,153]
        attributes[0]: Attribute[88,112] name="d" value="M000,000 l0 80-112 0" name[88,89] value[91,111]
        attributes[1]: Attribute[113,151] name="transform" value="translate(+001.00, 002.00)" name[113,122] value[124,150]
      childNodes[2]: Element[153,200] name="rect" name[154,158] content[193,193] startTag[153,193] endTag[193,200]
        attributes[0]: Attribute[159,175] name="width" value="+001.500px" name[159,164] value[165,175]
        attributes[1]: Attribute[176,192] name="height" value="002" name[176,182] value[184,191]
    childNodes[1]: Element[206,244] name="math" name[207,211] content[212,237] startTag[206,212] endTag[237,244]
      childNodes: Element[212,237] name="mi" name[213,215] content[231,232] startTag[212,231] endTag[232,237]
        attributes: Attribute[216,230] name="width" value="001.00" name[216,221] value[223,229]
        childNodes: Text[231,232] value="x"
    childNodes[2]: Element[244,283] name="div" name[245,248] content[277,277] startTag[244,277] endTag[277,283]
      attributes[0]: Attribute[249,261] name="d" value="M000,000" name[249,250] value[252,260]
      attributes[1]: Attribute[262,276] name="width" value="001.00" name[262,267] value[269,275]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p><svg viewBox="000 000 0024.0 24"><metadata><rdf:RDF/></metadata><path d="M000,000 l0 80-112 0" transform="translate(+001.00, 002.00)"/><rect width=+001.500px height="&#48;02"></rect></svg><math><mi width="001.00">x</mi></math><div d="M000,000" width="001.00"></div></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><svg viewBox="000 000 0024.0 24"><metadata><rdf:RDF/></metadata><path d="M000,000 l0 80-112 0" transform="translate(+001.00, 002.00)"/><rect width="+001.500px" height="002"/></svg><math><mi width="001.00">x</mi></math><div d="M000,000" width="001.00"/></p>
```

## prints {"mode":"copy"}: code

```
<!doctype html><p><svg viewBox="000 000 0024.0 24"><metadata><rdf:RDF/></metadata><path d="M000,000 l0 80-112 0" transform="translate(+001.00, 002.00)"/><rect width=+001.500px height="&#48;02"></rect></svg><math><mi width="001.00">x</mi></math><div d="M000,000" width="001.00"></div>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgPathData":true,"removeSvgMetadata":true,"xml":false}: code

```
<!doctype html><p><svg viewBox="0 0 24 24"><path d="M0 0v80h-112" transform="translate(1 2)"/><rect width=1.5 height=2></rect></svg><math><mi width=001.00>x</mi></math><div d=M000,000 width=001.00></div>
```

## prints {"mode":"minify","xml":false}: code

```
<!doctype html><p><svg viewBox="000 000 0024.0 24"><metadata><rdf:RDF/></metadata><path d="M000,000 l0 80-112 0" transform="translate(+001.00, 002.00)"/><rect width=+001.500px height=002></rect></svg><math><mi width=001.00>x</mi></math><div d=M000,000 width=001.00></div>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgPathData":true,"removeSvgMetadata":false,"xml":false}: code

```
<!doctype html><p><svg viewBox="0 0 24 24"><metadata><rdf:RDF/></metadata><path d="M0 0v80h-112" transform="translate(1 2)"/><rect width=1.5 height=2></rect></svg><math><mi width=001.00>x</mi></math><div d=M000,000 width=001.00></div>
```
