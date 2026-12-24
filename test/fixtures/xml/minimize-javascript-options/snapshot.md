## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,50|43,49] comment[50,129|59,126|50,59]<![CDATA[ close[129,138|131,137] text[138,140] attr[148,152|154,160|153,154|160,161]" open[140,162|141,147] text[162,211] close[211,220|213,219] text[220,222] attr[230,234|236,249|235,236|249,250]" open[222,251|223,229] text[251,270] close[270,279|272,278] text[279,281] attr[289,293|295,306|294,295|306,307]" open[281,308|282,288] text[308,327] close[327,336|329,335] text[336,338] open[338,345|339,344] text[345,366] close[366,374|368,373] text[374,375] close[375,381|377,380] text[381,382] end=382
```

## parses: tree

```
Document[0,382]
  childNodes: Element[0,381] name="svg" name[1,4] content[40,375] startTag[0,40] endTag[375,381]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,138] name="script" name[43,49] content[50,129] startTag[42,50] endTag[129,138]
      childNodes: Text[50,129] value="var message = \"hello\"; console.log(message); window.result = 1 + 2;"
    childNodes[2]: Text[138,140] value="\n\t"
    childNodes[3]: Element[140,220] name="script" name[141,147] content[162,211] startTag[140,162] endTag[211,220]
      attributes: Attribute[148,161] name="type" value="module" name[148,152] value[154,160]
      childNodes: Text[162,211] value="export const answer = 3 + 4; console.log(answer);"
    childNodes[4]: Text[220,222] value="\n\t"
    childNodes[5]: Element[222,279] name="script" name[223,229] content[251,270] startTag[222,251] endTag[270,279]
      attributes: Attribute[230,250] name="type" value="text/template" name[230,234] value[236,249]
      childNodes: Text[251,270] value="console.log( 123 );"
    childNodes[6]: Text[279,281] value="\n\t"
    childNodes[7]: Element[281,336] name="script" name[282,288] content[308,327] startTag[281,308] endTag[327,336]
      attributes: Attribute[289,307] name="href" value="external.js" name[289,293] value[295,306]
      childNodes: Text[308,327] value="console.log( 456 );"
    childNodes[8]: Text[336,338] value="\n\t"
    childNodes[9]: Element[338,374] name="style" name[339,344] content[345,366] startTag[338,345] endTag[366,374]
      childNodes: Text[345,366] value=".test { width: 16px }"
    childNodes[10]: Text[374,375] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<script><![CDATA[var message = "hello"; console.log(message); window.result = 1 + 2;]]></script>
	<script type="module">export const answer = 3 + 4; console.log(answer);</script>
	<script type="text/template">console.log( 123 );</script>
	<script href="external.js">console.log( 456 );</script>
	<style>.test { width: 16px }</style>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<script>var message = "hello"; console.log(message); window.result = 1 + 2;</script>
	<script type="module">export const answer = 3 + 4; console.log(answer);</script>
	<script type="text/template">console.log( 123 );</script>
	<script href="external.js">console.log( 456 );</script>
	<style>.test { width: 16px }</style>
</svg>
```

## prints {"print":"xmlMinify","javascript":{"compress":{"drop_console":true},"mangle":false,"format":{"quote_style":1}},"css":{"convertLengthUnits":true}}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<script>var message='hello';window.result=3;</script>
	<script type="module">export const answer=7;</script>
	<script type="text/template">console.log( 123 );</script>
	<script href="external.js">console.log( 456 );</script>
	<style>.test{width:1pc}</style>
</svg>
```

## prints {"print":"xmlMinify","javascript":false}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<script>var message = "hello"; console.log(message); window.result = 1 + 2;</script>
	<script type="module">export const answer = 3 + 4; console.log(answer);</script>
	<script type="text/template">console.log( 123 );</script>
	<script href="external.js">console.log( 456 );</script>
	<style>.test{width:16px}</style>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<script><![CDATA[var message = "hello"; console.log(message); window.result = 1 + 2;]]></script>
	<script type="module">export const answer = 3 + 4; console.log(answer);</script>
	<script type="text/template">console.log( 123 );</script>
	<script href="external.js">console.log( 456 );</script>
	<style>.test { width: 16px }</style>
</svg>

```

## prints {"print":"xmlMinify","javascript":{"compress":{"drop_console":true},"mangle":false},"renderEmbeddedSource":{"name":"answers","options":{"javascript/script":"kept()"}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<script>kept()</script>
	<script type="module">export const answer=7;</script>
	<script type="text/template">console.log( 123 );</script>
	<script href="external.js">console.log( 456 );</script>
	<style>.test{width:16px}</style>
</svg>
```

## prints {"print":"xmlMinify","renderEmbeddedSource":{"name":"answers","options":{"javascript":{"code":"answered()","errors":[]}}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<script>answered()</script>
	<script type="module">answered()</script>
	<script type="text/template">console.log( 123 );</script>
	<script href="external.js">console.log( 456 );</script>
	<style>.test{width:16px}</style>
</svg>
```

## prints {"print":"xmlMinify","renderEmbeddedSource":{"name":"answers","options":{"javascript":{"code":"answered()","errors":["failed"]}}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<script>var message = "hello"; console.log(message); window.result = 1 + 2;</script>
	<script type="module">export const answer = 3 + 4; console.log(answer);</script>
	<script type="text/template">console.log( 123 );</script>
	<script href="external.js">console.log( 456 );</script>
	<style>.test{width:16px}</style>
</svg>
── errors
failed
failed
```
