## tokenizes: tokens

```
attr[5,12|14,23|13,14|23,24]" attr[25,30|32,58|31,32|58,59]" attr[60,66|68,133|67,68|133,134]" open[0,135|1,4] text[135,137] open[137,144|138,143] text[144,204] close[204,212|206,211] text[212,214] open[214,222|215,221] text[222,312] close[312,321|314,320] text[321,323] open[323,331|324,330] comment[331,377|340,374|331,340]<![CDATA[ close[377,386|379,385] text[386,388] attr[396,400|402,413|401,402|413,414]" open[388,415|389,395] text[415,425] close[425,434|427,433] text[434,436] attr[442,447|449,451|448,449|451,452]" attr[453,459|461,463|460,461|463,464]" attr[465,470|472,487|471,472|487,488]" attr[489,496|498,518|497,498|518,519]" open[436,521|437,441|519,520]/ text[521,522] close[522,528|524,527] text[528,529] end=529
```

## parses: tree

```
Document[0,529]
  childNodes: Element[0,528] name="svg" name[1,4] content[135,522] startTag[0,135] endTag[522,528]
    attributes[0]: Attribute[5,24] name="viewBox" value="0 0 10 10" name[5,12] value[14,23]
    attributes[1]: Attribute[25,59] name="xmlns" value="http://www.w3.org/2000/svg" name[25,30] value[32,58]
    attributes[2]: Attribute[60,134] name="onload" value="  var  answer = 40 + 2 ;  /* a comment */ console.log( answer )  " name[60,66] value[68,133]
    childNodes[0]: Text[135,137] value="\n\t"
    childNodes[1]: Element[137,212] name="style" name[138,143] content[144,204] startTag[137,144] endTag[204,212]
      childNodes: Text[144,204] value="/* a comment */ rect { fill : red ; } /*! a legal comment */"
    childNodes[2]: Text[212,214] value="\n\t"
    childNodes[3]: Element[214,321] name="script" name[215,221] content[222,312] startTag[214,222] endTag[312,321]
      childNodes: Text[222,312] value="/* a comment */ function  greet ( name ) { return  \"hi \" + name ; } /*! a legal comment */"
    childNodes[4]: Text[321,323] value="\n\t"
    childNodes[5]: Element[323,386] name="script" name[324,330] content[331,377] startTag[323,331] endTag[377,386]
      childNodes: Text[331,377] value=" if ( 1 < 2 ) { greet ( \"x\" ) ; } "
    childNodes[6]: Text[386,388] value="\n\t"
    childNodes[7]: Element[388,434] name="script" name[389,395] content[415,425] startTag[388,415] endTag[425,434]
      attributes: Attribute[396,414] name="href" value="external.js" name[396,400] value[402,413]
      childNodes: Text[415,425] value=" kept ( ) "
    childNodes[8]: Text[434,436] value="\n\t"
    childNodes[9]: Element[436,521] name="rect" selfClosing name[437,441] content[521,521] startTag[436,521]
      attributes[0]: Attribute[442,452] name="width" value="10" name[442,447] value[449,451]
      attributes[1]: Attribute[453,464] name="height" value="10" name[453,459] value[461,463]
      attributes[2]: Attribute[465,488] name="style" value=" fill : blue ; " name[465,470] value[472,487]
      attributes[3]: Attribute[489,519] name="onclick" value=" greet ( 'rect' ) ; " name[489,496] value[498,518]
    childNodes[10]: Text[521,522] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg"
  onload="  var  answer = 40 + 2 ;  /* a comment */ console.log( answer )  "
>
	<style>/* a comment */ rect { fill : red ; } /*! a legal comment */</style>
	<script>/* a comment */ function  greet ( name ) { return  "hi " + name ; } /*! a legal comment */</script>
	<script><![CDATA[ if ( 1 < 2 ) { greet ( "x" ) ; } ]]></script>
	<script href="external.js"> kept ( ) </script>
	<rect
  width="10" height="10" style=" fill : blue ; " onclick=" greet ( 'rect' ) ; "
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" onload="  var  answer = 40 + 2 ;  /* a comment */ console.log( answer )  ">
	<style>/* a comment */ rect { fill : red ; } /*! a legal comment */</style>
	<script>/* a comment */ function  greet ( name ) { return  "hi " + name ; } /*! a legal comment */</script>
	<script> if ( 1 &lt; 2 ) { greet ( "x" ) ; } </script>
	<script href="external.js"> kept ( ) </script>
	<rect width="10" height="10" style=" fill : blue ; " onclick=" greet ( 'rect' ) ; "/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" onload="  var  answer = 40 + 2 ;  /* a comment */ console.log( answer )  ">
	<style>/* a comment */ rect { fill : red ; } /*! a legal comment */</style>
	<script>/* a comment */ function  greet ( name ) { return  "hi " + name ; } /*! a legal comment */</script>
	<script><![CDATA[ if ( 1 < 2 ) { greet ( "x" ) ; } ]]></script>
	<script href="external.js"> kept ( ) </script>
	<rect width="10" height="10" style=" fill : blue ; " onclick=" greet ( 'rect' ) ; "/>
</svg>

```

## prints {"print":"xmlMinify","collapseWhitespace":true,"renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":{"code":"go()","warnings":["heard"]},"javascript":"run()"},"async":true}}: code

```
<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" onload="go()"><style>rect{fill:red}/*! a legal comment */</style><script>run()</script><script>run()</script><script href="external.js"> kept ( ) </script><rect width="10" height="10" style="fill:blue" onclick="go()"/></svg>
── warnings
heard
heard
```

## prints {"print":"xmlMinify","renderEmbeddedSource":"offers"}: code

```
<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" onload="  var  answer = 40 + 2 ;  /* a comment */ console.log( answer )  ">
	<style>rect{fill:red}/*! a legal comment */</style>
	<script>/* a comment */ function  greet ( name ) { return  "hi " + name ; } /*! a legal comment */</script>
	<script><![CDATA[ if ( 1 < 2 ) { greet ( "x" ) ; } ]]></script>
	<script href="external.js"> kept ( ) </script>
	<rect width="10" height="10" style="fill:blue" onclick=" greet ( 'rect' ) ; "/>
</svg>
```

## prints {"print":"xmlMinify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"  var  answer = 40 + 2 ;  /* a comment */ console.log( answer )  " css/embedded-stylesheet:"/* a comment */ rect { fill : red ; } /*! a legal comment */" javascript/script:"/* a comment */ function  greet ( name ) { return  \"hi \" + name ; } /*! a legal comment */" javascript/script:" if ( 1 < 2 ) { greet ( \"x\" ) ; } " css/block-contents:" fill : blue ; " javascript/event-handler:" greet ( 'rect' ) ; "
```

## prints {"print":"xmlMinify","renderEmbeddedSource":"throws"}: code

```
<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" onload="  var  answer = 40 + 2 ;  /* a comment */ console.log( answer )  ">
	<style>/* a comment */ rect { fill : red ; } /*! a legal comment */</style>
	<script>/* a comment */ function  greet ( name ) { return  "hi " + name ; } /*! a legal comment */</script>
	<script><![CDATA[ if ( 1 < 2 ) { greet ( "x" ) ; } ]]></script>
	<script href="external.js"> kept ( ) </script>
	<rect width="10" height="10" style=" fill : blue ; " onclick=" greet ( 'rect' ) ; "/>
</svg>
── errors
Error: renderer throws
Error: renderer throws
Error: renderer throws
Error: renderer throws
Error: renderer throws
Error: renderer throws
```
