## tokenizes: tokens

```
open[0,7|1,6] text[7,29] close[29,37|31,36] open[37,45|38,44] text[45,61] close[61,70|63,69] attr[78,82|84,100|83,84|100,101]" open[70,102|71,77] text[102,118] close[118,127|120,126] attr[130,135|137,152|136,137|152,153]" open[127,154|128,129] text[154,155] close[155,159|157,158] attr[164,171|173,180|172,173|180,181]" open[159,182|160,163] text[182,185] open[185,192|186,190|190,191]/ text[192,195] close[195,201|197,200] attr[209,215|217,247|216,217|247,248]" open[201,249|202,208] close[249,258|251,257] end=258
```

## parses: tree

```
Document[0,258]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,37] name="style" name[1,6] content[7,29] startTag[0,7] endTag[29,37]
        childNodes: Text[7,29] value="  .a { color : red }  "
      childNodes[1]: Element[37,70] name="script" name[38,44] content[45,61] startTag[37,45] endTag[61,70]
        childNodes: Text[45,61] value="  var  a  =  1  "
      childNodes[2]: Element[70,127] name="script" name[71,77] content[102,118] startTag[70,102] endTag[118,127]
        attributes: Attribute[78,101] name="type" value="application/json" name[78,82] value[84,100]
        childNodes: Text[102,118] value="  { \"a\" :  1 }  "
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[127,159] name="p" name[128,129] content[154,155] startTag[127,154] endTag[155,159]
        attributes: Attribute[130,153] name="style" value="  color : red  " name[130,135] value[137,152]
        childNodes: Text[154,155] value="x"
      childNodes[1]: Element[159,201] name="svg" svg name[160,163] content[182,195] startTag[159,182] endTag[195,201]
        attributes: Attribute[164,181] name="viewBox" value="0 0 2 2" name[164,171] value[173,180]
        childNodes[0]: Text[182,185] value="   "
        childNodes[1]: Element[185,192] name="rect" svg selfClosing name[186,190] content[192,192] startTag[185,192]
        childNodes[2]: Text[192,195] value="   "
      childNodes[2]: Element[201,258] name="iframe" name[202,208] content[249,249] startTag[201,249] endTag[249,258]
        attributes: Attribute[209,248] name="srcdoc" value="<p>   inner   </p>" name[209,215] value[217,247]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>  .a { color : red }  </style><script>  var  a  =  1  </script><script
  type="application/json"
>  { "a" :  1 }  </script><p style="  color : red  ">x</p><svg
  viewBox="0 0 2 2"
>   <rect />   </svg><iframe srcdoc="&lt;p&gt;   inner   &lt;/p&gt;"></iframe>
```

## prints {"mode":"minify"}: code

```
<style>  .a { color : red }  </style><script>  var  a  =  1  </script><script type=application/json>  { "a" :  1 }  </script><p style="  color : red  ">x</p><svg viewBox="0 0 2 2">   <rect/>   </svg><iframe srcdoc="<p>   inner   </p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<style>  .a { color : red }  </style><script>  var  a  =  1  </script><script type=application/json>  { "a" :  1 }  </script><p style="  color : red  ">x</p><svg viewBox="0 0 2 2">   <rect/>   </svg><iframe srcdoc="<p>   inner   </p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style>  .a { color : red }  </style><script>  var  a  =  1  </script><script type=application/json>  { "a" :  1 }  </script><p style="  color : red  ">x</p><svg viewBox="0 0 2 2">   <rect/>   </svg><iframe srcdoc="<p>   inner   </p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"  .a { color : red }  " javascript/script:"  var  a  =  1  " json:"  { \"a\" :  1 }  " css/block-contents:"  color : red  " svg/foreign-element:"<svg viewBox=\"0 0 2 2\">   <rect/>   </svg>" html/srcdoc:"<p>   inner   </p>"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css":"/*css*/","javascript/script":"/*javascript*/","json":"/*json*/","css/block-contents":"/*css*/","svg/foreign-element":"/*svg*/","html/srcdoc":"/*html*/"}}}: code

```
<style>/*css*/</style><script>/*javascript*/</script><script type=application/json>/*json*/</script><p style=/*css*/>x</p>/*svg*/<iframe srcdoc="/*html*/"></iframe>
```

## prints {"mode":"copy"}: code

```
<style>  .a { color : red }  </style><script>  var  a  =  1  </script><script type="application/json">  { "a" :  1 }  </script><p style="  color : red  ">x</p><svg viewBox="0 0 2 2">   <rect/>   </svg><iframe srcdoc="&lt;p&gt;   inner   &lt;/p&gt;"></iframe>
```
