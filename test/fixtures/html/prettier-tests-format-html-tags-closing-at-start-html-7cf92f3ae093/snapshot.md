## tokenizes: tokens

```
open[0,5|1,4] text[5,25] attr[34,38|40,116|39,40|116,117]" open[25,125|26,27] text[125,135] close[135,144|137,138] text[144,160] close[160,166|162,165] text[166,167] open[167,172|168,171] text[172,192] attr[201,205|207,283|206,207|283,284]" open[192,292|193,194] text[292,302] close[302,311|304,305] text[311,322] close[322,328|324,327] text[328,329] end=329
```

## parses: tree

```
Document[0,329]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,166] name="div" name[1,4] content[5,160] startTag[0,5] endTag[160,166]
        childNodes[0]: Text[5,25] value="\n    aaaaaaaaaa\n    "
        childNodes[1]: Element[25,144] name="a" name[26,27] content[125,135] startTag[25,125] endTag[135,144]
          attributes: Attribute[34,117] name="href" value="longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong" name[34,38] value[40,116]
          childNodes: Text[125,135] value="bbbbbbbbbb"
        childNodes[2]: Text[144,160] value="\n    cccccccccc\n"
      childNodes[1]: Text[166,167] value="\n"
      childNodes[2]: Element[167,328] name="div" name[168,171] content[172,322] startTag[167,172] endTag[322,328]
        childNodes[0]: Text[172,192] value="\n    aaaaaaaaaa\n    "
        childNodes[1]: Element[192,311] name="a" name[193,194] content[292,302] startTag[192,292] endTag[302,311]
          attributes: Attribute[201,284] name="href" value="longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong" name[201,205] value[207,283]
          childNodes: Text[292,302] value="bbbbbbbbbb"
        childNodes[2]: Text[311,322] value="cccccccccc\n"
      childNodes[3]: Text[328,329] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div>
    aaaaaaaaaa
    <a
    href="longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong"
    >bbbbbbbbbb</a
  >
    cccccccccc
</div>
<div>
    aaaaaaaaaa
    <a
    href="longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong"
    >bbbbbbbbbb</a
  >cccccccccc
</div>

```

## prints {"mode":"minify"}: code

```
<div>
    aaaaaaaaaa
    <a href=longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong>bbbbbbbbbb</a>
    cccccccccc
</div>
<div>
    aaaaaaaaaa
    <a href=longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong>bbbbbbbbbb</a>cccccccccc
</div>

```

## prints {"mode":"copy"}: code

```
<div>
    aaaaaaaaaa
    <a
      href="longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong"
      >bbbbbbbbbb</a
    >
    cccccccccc
</div>
<div>
    aaaaaaaaaa
    <a
      href="longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong"
      >bbbbbbbbbb</a
    >cccccccccc
</div>

```
