## tokenizes: tokens

```
open[0,8|1,7] text[8,75] close[75,84|77,83] text[84,85] attr[93,97|99,105|98,99|105,106]" open[85,107|86,92] text[107,156] close[156,165|158,164] text[165,166] attr[174,178|180,196|179,180|196,197]" open[166,198|167,173] text[198,214] close[214,223|216,222] text[223,224] attr[232,236|238,251|237,238|251,252]" open[224,253|225,231] text[253,272] close[272,281|274,280] text[281,282] open[282,289|283,288] text[289,310] close[310,318|312,317] text[318,319] end=319
```

## parses: tree

```
Document[0,319]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,84] name="script" name[1,7] content[8,75] startTag[0,8] endTag[75,84]
        childNodes: Text[8,75] value="var message = \"hello\"; console.log(message); window.result = 1 + 2;"
      childNodes[1]: Text[84,85] value="\n"
      childNodes[2]: Element[85,165] name="script" name[86,92] content[107,156] startTag[85,107] endTag[156,165]
        attributes: Attribute[93,106] name="type" value="module" name[93,97] value[99,105]
        childNodes: Text[107,156] value="export const answer = 3 + 4; console.log(answer);"
      childNodes[3]: Text[165,166] value="\n"
      childNodes[4]: Element[166,223] name="script" name[167,173] content[198,214] startTag[166,198] endTag[214,223]
        attributes: Attribute[174,197] name="type" value="application/json" name[174,178] value[180,196]
        childNodes: Text[198,214] value="{ \"answer\": 42 }"
      childNodes[5]: Text[223,224] value="\n"
      childNodes[6]: Element[224,281] name="script" name[225,231] content[253,272] startTag[224,253] endTag[272,281]
        attributes: Attribute[232,252] name="type" value="text/template" name[232,236] value[238,251]
        childNodes: Text[253,272] value="console.log( 123 );"
      childNodes[7]: Text[281,282] value="\n"
      childNodes[8]: Element[282,318] name="style" name[283,288] content[289,310] startTag[282,289] endTag[310,318]
        childNodes: Text[289,310] value=".test { width: 16px }"
      childNodes[9]: Text[318,319] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script
  >var message = "hello"; console.log(message); window.result = 1 + 2;</script
>
<script type="module">export const answer = 3 + 4; console.log(answer);</script>
<script type="application/json">{ "answer": 42 }</script>
<script type="text/template">console.log( 123 );</script>
<style>.test { width: 16px }</style>

```

## prints {"mode":"minify"}: code

```
<script>var message = "hello"; console.log(message); window.result = 1 + 2;</script><script type=module>export const answer = 3 + 4; console.log(answer);</script><script type=application/json>{ "answer": 42 }</script><script type=text/template>console.log( 123 );</script><style>.test { width: 16px }</style>
```

## prints {"print":"htmlMinify","javascript":{"compress":{"drop_console":true},"mangle":false,"format":{"quote_style":1}},"css":{"convertLengthUnits":true}}: code

```
<script>var message='hello';window.result=3;</script><script type=module>export const answer=7;</script><script type=application/json>{"answer":42}</script><script type=text/template>console.log( 123 );</script><style>.test{width:1pc}</style>
```

## prints {"print":"htmlMinify","javascript":false}: code

```
<script>var message = "hello"; console.log(message); window.result = 1 + 2;</script><script type=module>export const answer = 3 + 4; console.log(answer);</script><script type=application/json>{"answer":42}</script><script type=text/template>console.log( 123 );</script><style>.test{width:16px}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"javascript":{"compress":false,"mangle":false,"format":{"quoteStyle":1}}}}}: code

```
<script>var message='hello';console.log(message);window.result=1+2;</script><script type=module>export const answer=3+4;console.log(answer);</script><script type=application/json>{"answer":42}</script><script type=text/template>console.log( 123 );</script><style>.test{width:16px}</style>
```

## prints {"mode":"copy"}: code

```
<script>var message = "hello"; console.log(message); window.result = 1 + 2;</script>
<script type="module">export const answer = 3 + 4; console.log(answer);</script>
<script type="application/json">{ "answer": 42 }</script>
<script type="text/template">console.log( 123 );</script>
<style>.test { width: 16px }</style>

```

## prints {"mode":"beautify","renderEmbeddedSource":{"name":"builtin","options":{"javascript":{"compress":{"drop_console":true},"format":{"quote_style":1}}}}}: code

```
<script>
  var message = 'hello';
  console.log(message);
  window.result = 1 + 2;
</script>
<script type="module">
  export const answer = 3 + 4;
  console.log(answer);
</script>
<script type="application/json">
  { "answer": 42 }
</script>
<script type="text/template">console.log( 123 );</script>
<style>
  .test {
    width: 16px;
  }
</style>

```

## prints {"print":"htmlMinify","javascript":{"compress":{"drop_console":true},"mangle":false},"renderEmbeddedSource":{"name":"answers","options":{"javascript/script":"kept()"}}}: code

```
<script>kept()</script><script type=module>export const answer=7;</script><script type=application/json>{"answer":42}</script><script type=text/template>console.log( 123 );</script><style>.test{width:16px}</style>
```
