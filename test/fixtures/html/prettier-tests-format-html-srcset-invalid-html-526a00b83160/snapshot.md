## tokenizes: tokens

```
attr[5,8|10,11|9,10|11,12]" attr[13,19|21,89|20,21|89,90]" attr[92,95|97,97|96,97|97,98]" open[0,100|1,4|98,99]/ text[100,102] attr[107,110|112,113|111,112|113,114]" attr[115,121|123,170|122,123|170,171]" attr[173,176|178,178|177,178|178,179]" open[102,181|103,106|179,180]/ text[181,183] attr[188,191|193,194|192,193|194,195]" attr[196,202|204,207|203,204|207,208]" open[183,210|184,187|208,209]/ text[210,212] attr[217,220|222,223|221,222|223,224]" attr[225,231|233,236|232,233|236,237]" open[212,239|213,216|237,238]/ text[239,240] end=240
```

## parses: tree

```
Document[0,240]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,100] name="img" selfClosing name[1,4] content[100,100] startTag[0,100]
        attributes[0]: Attribute[5,12] name="src" value="a" name[5,8] value[10,11]
        attributes[1]: Attribute[13,90] name="srcset" value="\n should-not-format  400w 100h,\n       should-not-format  500w 200h\n" name[13,19] value[21,89]
        attributes[2]: Attribute[92,98] name="alt" name[92,95] value[97,97]
      childNodes[1]: Text[100,102] value="\n\n"
      childNodes[2]: Element[102,181] name="img" selfClosing name[103,106] content[181,181] startTag[102,181]
        attributes[0]: Attribute[107,114] name="src" value="a" name[107,110] value[112,113]
        attributes[1]: Attribute[115,171] name="srcset" value="\n should-not-format ,, should-not-format 0q,,,\n" name[115,121] value[123,170]
        attributes[2]: Attribute[173,179] name="alt" name[173,176] value[178,178]
      childNodes[3]: Text[181,183] value="\n\n"
      childNodes[4]: Element[183,210] name="img" selfClosing name[184,187] content[210,210] startTag[183,210]
        attributes[0]: Attribute[188,195] name="src" value="a" name[188,191] value[193,194]
        attributes[1]: Attribute[196,208] name="srcset" value=",,," name[196,202] value[204,207]
      childNodes[5]: Text[210,212] value="\n\n"
      childNodes[6]: Element[212,239] name="img" selfClosing name[213,216] content[239,239] startTag[212,239]
        attributes[0]: Attribute[217,224] name="src" value="a" name[217,220] value[222,223]
        attributes[1]: Attribute[225,237] name="srcset" value="   " name[225,231] value[233,236]
      childNodes[7]: Text[239,240] value="\n"
```

## parses: errors

```
warning[0,100]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img
  src="a"
  srcset="
 should-not-format  400w 100h,
       should-not-format  500w 200h
"
  alt=""
/>

<img
  src="a"
  srcset="
 should-not-format ,, should-not-format 0q,,,
"
  alt=""
/>

<img src="a" srcset=",,," />

<img src="a" srcset="   " />

```

## prints {"mode":"minify"}: code

```
<img src=a srcset="should-not-format 400w 100h,should-not-format 500w 200h" alt>

<img src=a srcset="
 should-not-format ,, should-not-format 0q,,,
" alt>

<img src=a srcset=,,,>

<img src=a srcset="   ">

```

## prints {"mode":"copy"}: code

```
<img src="a"
srcset="
 should-not-format  400w 100h,
       should-not-format  500w 200h
"
 alt=""/>

<img src="a"
srcset="
 should-not-format ,, should-not-format 0q,,,
"
 alt=""/>

<img src="a"
srcset=",,,"/>

<img src="a"
srcset="   "/>

```
