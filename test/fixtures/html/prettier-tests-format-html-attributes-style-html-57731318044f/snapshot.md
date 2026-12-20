## tokenizes: tokens

```
attr[5,10|12,27|11,12|27,28]" open[0,29|1,4] close[29,35|31,34] text[35,37] attr[42,47|49,50|48,49|50,51]" open[37,52|38,41] close[52,58|54,57] text[58,59] attr[64,69|-1,-1] open[59,70|60,63] close[70,76|72,75] text[76,78] attr[83,88|90,422|89,90|422,423]" open[78,424|79,82] close[424,430|426,429] text[430,434] attr[439,444|446,534|445,446|534,535]" open[434,536|435,438] close[536,542|538,541] text[542,544] attr[549,554|556,603|555,556|603,604]" open[544,605|545,548] text[605,608] close[608,614|610,613] text[614,617] attr[622,627|629,666|628,629|666,667]" open[617,668|618,621] text[668,671] close[671,677|673,676] text[677,679] attr[684,695|-1,-1] attr[696,707|-1,-1] attr[708,719|-1,-1] attr[720,731|-1,-1] attr[732,743|-1,-1] attr[744,755|-1,-1] attr[756,767|-1,-1] attr[769,774|776,864|775,776|864,865]" attr[867,878|-1,-1] attr[879,890|-1,-1] attr[891,902|-1,-1] attr[903,914|-1,-1] attr[915,926|-1,-1] attr[927,938|-1,-1] attr[939,950|-1,-1] open[679,952|680,683] text[952,955] close[955,961|957,960] text[961,963] attr[968,973|975,990|974,975|990,991]" open[963,994|964,967] close[994,1000|996,999] text[1000,1002] attr[1007,1012|1014,1043|1013,1014|1043,1044]" open[1002,1046|1003,1006] close[1046,1052|1048,1051] end=1052
```

## parses: tree

```
Document[0,1052]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,35] name="div" name[1,4] content[29,29] startTag[0,29] endTag[29,35]
        attributes: Attribute[5,28] name="style" value="\n\ncolor:\n#fFf\n\n" name[5,10] value[12,27]
      childNodes[1]: Text[35,37] value="\n\n"
      childNodes[2]: Element[37,58] name="div" name[38,41] content[52,52] startTag[37,52] endTag[52,58]
        attributes: Attribute[42,51] name="style" value=" " name[42,47] value[49,50]
      childNodes[3]: Text[58,59] value="\n"
      childNodes[4]: Element[59,76] name="div" name[60,63] content[70,70] startTag[59,70] endTag[70,76]
        attributes: Attribute[64,69] name="style" name[64,69]
      childNodes[5]: Text[76,78] value="\n\n"
      childNodes[6]: Element[78,430] name="div" name[79,82] content[424,424] startTag[78,424] endTag[424,430]
        attributes: Attribute[83,423] name="style" value="\n\nall: initial;display: block;\ncontain: content;text-align: center;\n\n\n\nbackground: linear-gradient(to left, hotpink, #FFF00F, #ccc, hsla(240, 100%, 50%, .05), transparent);\nbackground: linear-gradient(to left, hsla(240, 100%, 50%, .05), red);\nmax-width: 500px;margin: 0 auto;\nborder-radius: 8px;transition: transform .2s ease-out;\n\n" name[83,88] value[90,422]
      childNodes[7]: Text[430,434] value="\n\n\n\n"
      childNodes[8]: Element[434,542] name="div" name[435,438] content[536,536] startTag[434,536] endTag[536,542]
        attributes: Attribute[439,535] name="style" value="\nbackground: linear-gradient(to left, hotpink, hsla(240, 100%, 50%, .05), transparent);\n" name[439,444] value[446,534]
      childNodes[9]: Text[542,544] value="\n\n"
      childNodes[10]: Element[544,614] name="div" name[545,548] content[605,608] startTag[544,605] endTag[608,614]
        attributes: Attribute[549,604] name="style" value="   color : red;\n            display    :inline " name[549,554] value[556,603]
        childNodes: Text[605,608] value="\n  "
      childNodes[11]: Text[614,617] value="\n\n\n"
      childNodes[12]: Element[617,677] name="div" name[618,621] content[668,671] startTag[617,668] endTag[671,677]
        attributes: Attribute[622,667] name="style" value="  \n\ncolor: green;\n\ndisplay: inline \n\n" name[622,627] value[629,666]
        childNodes: Text[668,671] value="\n  "
      childNodes[13]: Text[677,679] value="\n\n"
      childNodes[14]: Element[679,961] name="div" name[680,683] content[952,955] startTag[679,952] endTag[955,961]
        attributes[0]: Attribute[684,695] name="attribute-1" name[684,695]
        attributes[1]: Attribute[696,707] name="attribute-2" name[696,707]
        attributes[2]: Attribute[708,719] name="attribute-3" name[708,719]
        attributes[3]: Attribute[720,731] name="attribute-4" name[720,731]
        attributes[4]: Attribute[732,743] name="attribute-5" name[732,743]
        attributes[5]: Attribute[744,755] name="attribute-6" name[744,755]
        attributes[6]: Attribute[756,767] name="attribute-7" name[756,767]
        attributes[7]: Attribute[769,865] name="style" value="css-prop-1: css-value;css-prop-2: css-value;css-prop-3: css-value;css-prop-4: css-value;" name[769,774] value[776,864]
        childNodes: Text[952,955] value="\n  "
      childNodes[15]: Text[961,963] value="\n\n"
      childNodes[16]: Element[963,1000] name="div" name[964,967] content[994,994] startTag[963,994] endTag[994,1000]
        attributes: Attribute[968,991] name="style" value="{{ ...styles }}" name[968,973] value[975,990]
      childNodes[17]: Text[1000,1002] value="\n\n"
      childNodes[18]: Element[1002,1052] name="div" name[1003,1006] content[1046,1046] startTag[1002,1046] endTag[1046,1052]
        attributes: Attribute[1007,1044] name="style" value="color: red; {{ otherStyles }}" name[1007,1012] value[1014,1043]
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div
  style="

color:
#fFf

"
></div>

<div style=" "></div>
<div style></div>

<div
  style="

all: initial;display: block;
contain: content;text-align: center;



background: linear-gradient(to left, hotpink, #FFF00F, #ccc, hsla(240, 100%, 50%, .05), transparent);
background: linear-gradient(to left, hsla(240, 100%, 50%, .05), red);
max-width: 500px;margin: 0 auto;
border-radius: 8px;transition: transform .2s ease-out;

"
></div>



<div
  style="
background: linear-gradient(to left, hotpink, hsla(240, 100%, 50%, .05), transparent);
"
></div>

<div
  style="   color : red;
            display    :inline "
>
  </div>


<div
  style="  

color: green;

display: inline 

"
>
  </div>

<div
  attribute-1
  attribute-2
  attribute-3
  attribute-4
  attribute-5
  attribute-6
  attribute-7
  style="css-prop-1: css-value;css-prop-2: css-value;css-prop-3: css-value;css-prop-4: css-value;"
  attribute-1
  attribute-2
  attribute-3
  attribute-4
  attribute-5
  attribute-6
  attribute-7
>
  </div>

<div style="{{ ...styles }}"></div>

<div style="color: red; {{ otherStyles }}"></div>
```

## prints {"mode":"minify"}: code

```
<div style="

color:
#fFf

"></div>

<div style=" "></div>
<div style></div>

<div style="

all: initial;display: block;
contain: content;text-align: center;



background: linear-gradient(to left, hotpink, #FFF00F, #ccc, hsla(240, 100%, 50%, .05), transparent);
background: linear-gradient(to left, hsla(240, 100%, 50%, .05), red);
max-width: 500px;margin: 0 auto;
border-radius: 8px;transition: transform .2s ease-out;

"></div>



<div style="
background: linear-gradient(to left, hotpink, hsla(240, 100%, 50%, .05), transparent);
"></div>

<div style="   color : red;
            display    :inline ">
  </div>


<div style="  

color: green;

display: inline 

">
  </div>

<div attribute-1 attribute-2 attribute-3 attribute-4 attribute-5 attribute-6 attribute-7 style="css-prop-1: css-value;css-prop-2: css-value;css-prop-3: css-value;css-prop-4: css-value;">
  </div>

<div style="{{ ...styles }}"></div>

<div style="color: red; {{ otherStyles }}"></div>
```

## prints {"mode":"copy"}: code

```
<div style="

color:
#fFf

"></div>

<div style=" "></div>
<div style></div>

<div style="

all: initial;display: block;
contain: content;text-align: center;



background: linear-gradient(to left, hotpink, #FFF00F, #ccc, hsla(240, 100%, 50%, .05), transparent);
background: linear-gradient(to left, hsla(240, 100%, 50%, .05), red);
max-width: 500px;margin: 0 auto;
border-radius: 8px;transition: transform .2s ease-out;

"></div>



<div style="
background: linear-gradient(to left, hotpink, hsla(240, 100%, 50%, .05), transparent);
"></div>

<div style="   color : red;
            display    :inline ">
  </div>


<div style="  

color: green;

display: inline 

">
  </div>

<div attribute-1 attribute-2 attribute-3 attribute-4 attribute-5 attribute-6 attribute-7 
style="css-prop-1: css-value;css-prop-2: css-value;css-prop-3: css-value;css-prop-4: css-value;"
 attribute-1 attribute-2 attribute-3 attribute-4 attribute-5 attribute-6 attribute-7 >
  </div>

<div style="{{ ...styles }}" 
></div>

<div style="color: red; {{ otherStyles }}"
></div>
```
