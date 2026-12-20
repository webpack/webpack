## tokenizes: tokens

```
open[0,9|1,8] text[9,10] open[10,15|11,14] close[15,21|17,20] text[21,22] close[22,32|24,31] open[32,41|33,40] open[41,46|42,45] close[46,52|48,51] text[52,53] close[53,63|55,62] open[63,72|64,71] text[72,73] open[73,78|74,77] close[78,84|80,83] close[84,94|86,93] open[94,103|95,102] text[103,104] open[104,109|105,108] close[109,115|111,114] open[115,118|116,117] text[118,119] close[119,129|121,128] open[129,138|130,137] text[138,139] comment[139,147|143,144|139,143]<!-- open[147,152|148,151] close[152,158|154,157] text[158,160] close[160,170|162,169] open[170,179|171,178] text[179,180] open[180,187|181,186] close[187,195|189,194] open[195,200|196,199] close[200,206|202,205] open[206,214|207,213] close[214,223|216,222] text[223,224] close[224,234|226,233] open[234,243|235,242] text[243,244] open[244,250|245,249] close[250,257|252,256] text[257,258] close[258,268|260,267] end=268
```

## parses: tree

```
Document[0,268]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,32] name="section" name[1,8] content[9,22] startTag[0,9] endTag[22,32]
        childNodes[0]: Text[9,10] value="a"
        childNodes[1]: Element[10,21] name="div" name[11,14] content[15,15] startTag[10,15] endTag[15,21]
        childNodes[2]: Text[21,22] value="b"
      childNodes[1]: Element[32,63] name="section" name[33,40] content[41,53] startTag[32,41] endTag[53,63]
        childNodes[0]: Element[41,52] name="div" name[42,45] content[46,46] startTag[41,46] endTag[46,52]
        childNodes[1]: Text[52,53] value="b"
      childNodes[2]: Element[63,94] name="section" name[64,71] content[72,84] startTag[63,72] endTag[84,94]
        childNodes[0]: Text[72,73] value="a"
        childNodes[1]: Element[73,84] name="div" name[74,77] content[78,78] startTag[73,78] endTag[78,84]
      childNodes[3]: Element[94,129] name="section" name[95,102] content[103,119] startTag[94,103] endTag[119,129]
        childNodes[0]: Text[103,104] value="a"
        childNodes[1]: Element[104,115] name="div" name[105,108] content[109,109] startTag[104,109] endTag[109,115]
        childNodes[2]: Element[115,119] name="p" name[116,117] content[118,119] startTag[115,118]
          childNodes: Text[118,119] value="b"
      childNodes[4]: Element[129,170] name="section" name[130,137] content[138,160] startTag[129,138] endTag[160,170]
        childNodes[0]: Text[138,139] value="a"
        childNodes[1]: Comment[139,147] value="c"
        childNodes[2]: Element[147,158] name="div" name[148,151] content[152,152] startTag[147,152] endTag[152,158]
        childNodes[3]: Text[158,160] value=" b"
      childNodes[5]: Element[170,234] name="section" name[171,178] content[179,224] startTag[170,179] endTag[224,234]
        childNodes[0]: Text[179,180] value="a"
        childNodes[1]: Element[180,195] name="style" name[181,186] content[187,187] startTag[180,187] endTag[187,195]
        childNodes[2]: Element[195,206] name="div" name[196,199] content[200,200] startTag[195,200] endTag[200,206]
        childNodes[3]: Element[206,223] name="script" name[207,213] content[214,214] startTag[206,214] endTag[214,223]
        childNodes[4]: Text[223,224] value="b"
      childNodes[6]: Element[234,268] name="section" name[235,242] content[243,258] startTag[234,243] endTag[258,268]
        childNodes[0]: Text[243,244] value="a"
        childNodes[1]: Element[244,257] name="span" name[245,249] content[250,250] startTag[244,250] endTag[250,257]
        childNodes[2]: Text[257,258] value="b"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<section
  >a<div></div>b</section
><section
  ><div></div>b</section
><section
  >a<div></div></section
><section
  >a<div></div
  ><p>b</p></section
><section
  >a<!--c--><div></div> b</section
><section
  >a<style></style
  ><div></div
  ><script></script>b</section
><section>a<span></span>b</section>
```

## prints {"mode":"minify"}: code

```
<section>a<div></div>b</section><section><div></div>b</section><section>a<div></div></section><section>a<div></div><p>b</section><section>a<div></div> b</section><section>a<style></style><div></div><script></script>b</section><section>a<span></span>b</section>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<section>a<div></div>b</section><section>b</section><section>a</section><section>a<p>b</section><section>a<div></div> b</section><section>a<div></div>b</section><section>ab</section>
```

## prints {"mode":"copy"}: code

```
<section>a<div></div>b</section><section><div></div>b</section><section>a<div></div></section><section>a<div></div><p>b</section><section>a<!--c--><div></div> b</section><section>a<style></style><div></div><script></script>b</section><section>a<span></span>b</section>
```
