## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[24,32|34,41|33,34|41,42]" attr[43,47|49,64|48,49|64,65]" open[16,66|17,23] text[66,84] close[84,93|86,92] text[93,94] attr[102,110|112,122|111,112|122,123]" attr[124,128|130,145|129,130|145,146]" open[94,147|95,101] text[147,165] close[165,174|167,173] text[174,175] attr[183,191|193,206|192,193|206,207]" attr[208,212|214,229|213,214|229,230]" open[175,231|176,182] text[231,249] close[249,258|251,257] text[258,259] attr[267,275|277,277|276,277|277,278]" attr[279,283|285,300|284,285|300,301]" open[259,302|260,266] text[302,320] close[320,329|322,328] text[329,330] attr[338,346|348,360|347,348|360,361]" attr[362,366|368,383|367,368|383,384]" open[330,385|331,337] text[385,403] close[403,412|405,411] text[412,413] attr[421,429|431,443|430,431|443,444]" attr[445,449|451,466|450,451|466,467]" open[413,468|414,420] text[468,486] close[486,495|488,494] text[495,496] attr[504,508|510,525|509,510|525,526]" attr[527,535|537,545|536,537|545,546]" open[496,547|497,503] text[547,565] close[565,574|567,573] text[574,575] end=575
```

## parses: tree

```
Document[0,575]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,93] name="script" name[17,23] content[66,84] startTag[16,66] endTag[84,93]
        attributes[0]: Attribute[24,42] name="language" value="example" name[24,32] value[34,41]
        attributes[1]: Attribute[43,65] name="type" value="text/javascript" name[43,47] value[49,64]
        childNodes: Text[66,84] value="document.title=\"a\""
      childNodes[1]: Text[93,94] value="\n"
      childNodes[2]: Element[94,174] name="script" name[95,101] content[147,165] startTag[94,147] endTag[165,174]
        attributes[0]: Attribute[102,123] name="language" value="javascript" name[102,110] value[112,122]
        attributes[1]: Attribute[124,146] name="type" value="text/javascript" name[124,128] value[130,145]
        childNodes: Text[147,165] value="document.title=\"b\""
      childNodes[3]: Text[174,175] value="\n"
      childNodes[4]: Element[175,258] name="script" name[176,182] content[231,249] startTag[175,231] endTag[249,258]
        attributes[0]: Attribute[183,207] name="language" value="JavaScript1.2" name[183,191] value[193,206]
        attributes[1]: Attribute[208,230] name="type" value="text/javascript" name[208,212] value[214,229]
        childNodes: Text[231,249] value="document.title=\"c\""
      childNodes[5]: Text[258,259] value="\n"
      childNodes[6]: Element[259,329] name="script" name[260,266] content[302,320] startTag[259,302] endTag[320,329]
        attributes[0]: Attribute[267,278] name="language" name[267,275] value[277,277]
        attributes[1]: Attribute[279,301] name="type" value="text/javascript" name[279,283] value[285,300]
        childNodes: Text[302,320] value="document.title=\"d\""
      childNodes[7]: Text[329,330] value="\n"
      childNodes[8]: Element[330,412] name="script" name[331,337] content[385,403] startTag[330,385] endTag[403,412]
        attributes[0]: Attribute[338,361] name="language" value=" javascript " name[338,346] value[348,360]
        attributes[1]: Attribute[362,384] name="type" value="text/javascript" name[362,366] value[368,383]
        childNodes: Text[385,403] value="document.title=\"e\""
      childNodes[9]: Text[412,413] value="\n"
      childNodes[10]: Element[413,495] name="script" name[414,420] content[468,486] startTag[413,468] endTag[486,495]
        attributes[0]: Attribute[421,444] name="language" value="example" name[421,429] value[431,443]
        attributes[1]: Attribute[445,467] name="type" value="text/javascript" name[445,449] value[451,466]
        childNodes: Text[468,486] value="document.title=\"f\""
      childNodes[11]: Text[495,496] value="\n"
      childNodes[12]: Element[496,574] name="script" name[497,503] content[547,565] startTag[496,547] endTag[565,574]
        attributes[0]: Attribute[504,526] name="type" value="text/javascript" name[504,508] value[510,525]
        attributes[1]: Attribute[527,546] name="language" value="vbscript" name[527,535] value[537,545]
        childNodes: Text[547,565] value="document.title=\"g\""
      childNodes[13]: Text[574,575] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<script language="example" type="text/javascript">document.title="a"</script>
<script language="javascript" type="text/javascript">document.title="b"</script>
<script language="JavaScript1.2" type="text/javascript"
  >document.title="c"</script
>
<script language="" type="text/javascript">document.title="d"</script>
<script language=" javascript " type="text/javascript"
  >document.title="e"</script
>
<script language="&#x65;xample" type="text/javascript"
  >document.title="f"</script
>
<script type="text/javascript" language="vbscript">document.title="g"</script>

```

## prints {"mode":"minify"}: code

```
<!doctype html><script language=example type=text/javascript>document.title="a"</script><script language=javascript type=text/javascript>document.title="b"</script><script language=JavaScript1.2 type=text/javascript>document.title="c"</script><script language type=text/javascript>document.title="d"</script><script language=" javascript " type=text/javascript>document.title="e"</script><script language=example type=text/javascript>document.title="f"</script><script type=text/javascript language=vbscript>document.title="g"</script>
```

## prints {"mode":"minify","removeRedundantAttributes":true}: code

```
<!doctype html><script language=example type=text/javascript>document.title="a"</script><script>document.title="b"</script><script language=JavaScript1.2>document.title="c"</script><script language>document.title="d"</script><script language=" javascript " type=text/javascript>document.title="e"</script><script language=example type=text/javascript>document.title="f"</script><script type=text/javascript language=vbscript>document.title="g"</script>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<script language="example" type="text/javascript">document.title="a"</script>
<script language="javascript" type="text/javascript">document.title="b"</script>
<script language="JavaScript1.2" type="text/javascript">document.title="c"</script>
<script language="" type="text/javascript">document.title="d"</script>
<script language=" javascript " type="text/javascript">document.title="e"</script>
<script language="&#x65;xample" type="text/javascript">document.title="f"</script>
<script type="text/javascript" language="vbscript">document.title="g"</script>

```
