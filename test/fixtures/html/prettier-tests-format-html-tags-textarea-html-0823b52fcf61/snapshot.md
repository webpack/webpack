## tokenizes: tokens

```
open[0,5|1,4] text[5,8] open[8,13|9,12] text[13,18] open[18,23|19,22] text[23,30] open[30,35|31,34] text[35,44] open[44,49|45,48] text[49,60] open[60,65|61,64] text[65,78] open[78,83|79,82] text[83,98] open[98,103|99,102] text[103,120] open[120,125|121,124] text[125,144] open[144,149|145,148] text[149,170] open[170,175|171,174] text[175,198] open[198,203|199,202] text[203,228] attr[238,242|244,246|243,244|246,247]" attr[248,252|254,256|253,254|256,257]" attr[258,262|264,268|263,264|268,269]" open[228,270|229,237] text[270,326] close[326,337|328,336] text[337,360] close[360,366|362,365] text[366,387] close[387,393|389,392] text[393,412] close[412,418|414,417] text[418,435] close[435,441|437,440] text[441,456] close[456,462|458,461] text[462,475] close[475,481|477,480] text[481,492] close[492,498|494,497] text[498,507] close[507,513|509,512] text[513,520] close[520,526|522,525] text[526,531] close[531,537|533,536] text[537,540] close[540,546|542,545] text[546,547] close[547,553|549,552] text[553,554] open[554,564|555,563] close[564,575|566,574] text[575,577] open[577,582|578,581] open[582,592|583,591] text[592,603] close[603,614|605,613] close[614,620|616,619] text[620,621] end=621
```

## parses: tree

```
Document[0,621]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,553] name="div" name[1,4] content[5,547] startTag[0,5] endTag[547,553]
        childNodes[0]: Text[5,8] value="\n  "
        childNodes[1]: Element[8,546] name="div" name[9,12] content[13,540] startTag[8,13] endTag[540,546]
          childNodes[0]: Text[13,18] value="\n    "
          childNodes[1]: Element[18,537] name="div" name[19,22] content[23,531] startTag[18,23] endTag[531,537]
            childNodes[0]: Text[23,30] value="\n      "
            childNodes[1]: Element[30,526] name="div" name[31,34] content[35,520] startTag[30,35] endTag[520,526]
              childNodes[0]: Text[35,44] value="\n        "
              childNodes[1]: Element[44,513] name="div" name[45,48] content[49,507] startTag[44,49] endTag[507,513]
                childNodes[0]: Text[49,60] value="\n          "
                childNodes[1]: Element[60,498] name="div" name[61,64] content[65,492] startTag[60,65] endTag[492,498]
                  childNodes[0]: Text[65,78] value="\n            "
                  childNodes[1]: Element[78,481] name="div" name[79,82] content[83,475] startTag[78,83] endTag[475,481]
                    childNodes[0]: Text[83,98] value="\n              "
                    childNodes[1]: Element[98,462] name="div" name[99,102] content[103,456] startTag[98,103] endTag[456,462]
                      childNodes[0]: Text[103,120] value="\n                "
                      childNodes[1]: Element[120,441] name="div" name[121,124] content[125,435] startTag[120,125] endTag[435,441]
                        childNodes[0]: Text[125,144] value="\n                  "
                        childNodes[1]: Element[144,418] name="div" name[145,148] content[149,412] startTag[144,149] endTag[412,418]
                          childNodes[0]: Text[149,170] value="\n                    "
                          childNodes[1]: Element[170,393] name="div" name[171,174] content[175,387] startTag[170,175] endTag[387,393]
                            childNodes[0]: Text[175,198] value="\n                      "
                            childNodes[1]: Element[198,366] name="div" name[199,202] content[203,360] startTag[198,203] endTag[360,366]
                              childNodes[0]: Text[203,228] value="\n                        "
                              childNodes[1]: Element[228,337] name="textarea" name[229,237] content[270,326] startTag[228,270] endTag[326,337]
                                attributes[0]: Attribute[238,247] name="rows" value="10" name[238,242] value[244,246]
                                attributes[1]: Attribute[248,257] name="cols" value="45" name[248,252] value[254,256]
                                attributes[2]: Attribute[258,269] name="name" value="text" name[258,262] value[264,268]
                                childNodes: Text[270,326] value="                        String\n                        "
                              childNodes[2]: Text[337,360] value="\n                      "
                            childNodes[2]: Text[366,387] value="\n                    "
                          childNodes[2]: Text[393,412] value="\n                  "
                        childNodes[2]: Text[418,435] value="\n                "
                      childNodes[2]: Text[441,456] value="\n              "
                    childNodes[2]: Text[462,475] value="\n            "
                  childNodes[2]: Text[481,492] value="\n          "
                childNodes[2]: Text[498,507] value="\n        "
              childNodes[2]: Text[513,520] value="\n      "
            childNodes[2]: Text[526,531] value="\n    "
          childNodes[2]: Text[537,540] value="\n  "
        childNodes[2]: Text[546,547] value="\n"
      childNodes[1]: Text[553,554] value="\n"
      childNodes[2]: Element[554,575] name="textarea" name[555,563] content[564,564] startTag[554,564] endTag[564,575]
      childNodes[3]: Text[575,577] value="\n\n"
      childNodes[4]: Element[577,620] name="div" name[578,581] content[582,614] startTag[577,582] endTag[614,620]
        childNodes: Element[582,614] name="textarea" name[583,591] content[592,603] startTag[582,592] endTag[603,614]
          childNodes: Text[592,603] value="lorem ipsum"
      childNodes[5]: Text[620,621] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div>
  <div>
    <div>
      <div>
        <div>
          <div>
            <div>
              <div>
                <div>
                  <div>
                    <div>
                      <div>
                        <textarea rows="10" cols="45" name="text">
                        String
                        </textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<textarea></textarea>

<div><textarea>lorem ipsum</textarea></div>

```

## prints {"mode":"minify"}: code

```
<div>
  <div>
    <div>
      <div>
        <div>
          <div>
            <div>
              <div>
                <div>
                  <div>
                    <div>
                      <div>
                        <textarea rows=10 cols=45 name=text>                        String
                        </textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<textarea></textarea>

<div><textarea>lorem ipsum</textarea></div>

```

## prints {"mode":"copy"}: code

```
<div>
  <div>
    <div>
      <div>
        <div>
          <div>
            <div>
              <div>
                <div>
                  <div>
                    <div>
                      <div>
                        <textarea rows="10" cols="45" name="text">
                        String
                        </textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<textarea></textarea>

<div><textarea>lorem ipsum</textarea></div>

```
