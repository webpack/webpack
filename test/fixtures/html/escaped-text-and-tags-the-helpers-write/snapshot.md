## tokenizes: tokens

```
open[0,7|1,6] text[7,16] close[16,24|18,23] attr[27,32|34,72|33,34|72,73]" open[24,74|25,26] text[74,104] close[104,108|106,107] text[108,109] end=109
```

## parses: tree

```
Document[0,109]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,24] name="title" name[1,6] content[7,16] startTag[0,7] endTag[16,24]
        childNodes: Text[7,16] value="A & B"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[24,108] name="p" name[25,26] content[74,104] startTag[24,74] endTag[104,108]
        attributes: Attribute[27,73] name="title" value="a&b c\nd \"e\" 'f'" name[27,32] value[34,72]
        childNodes: Text[74,104] value="{{a}} {{b}} < ${c}"
      childNodes[1]: Text[108,109] value="\n"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<title>A &amp; B</title><p title="a&amp;b&nbsp;c&#10;d &quot;e&quot; 'f'"
  >{{a}} &#123;{b}} &lt; &#36;{c}</p
>

```

## prints {"mode":"minify"}: code

```
<title>A & B</title><p title='a&b c
d "e" &#39;f&#39;'>{{a}} &#123;{b}} &lt; &#36;{c}</p>

```

## prints {"mode":"copy"}: code

```
<title>A &amp; B</title><p title="a&amp;b&nbsp;c&#10;d &quot;e&quot; 'f'">{{a}} &#123;{b}} &lt; &#36;{c}</p>

```

## answers its calls: answers

```
escapeAttribute("plain with spaces, <tags> and 'quotes'") = "plain with spaces, <tags> and 'quotes'"
escapeAttribute("") = ""
escapeAttribute("&") = "&amp;"
escapeAttribute("\"a\"\"") = "&quot;a&quot;&quot;"
escapeAttribute("a&b\u00a0c\nd\re\"f'g<") = "a&amp;b&nbsp;c&#10;d&#13;e&quot;f'g<"
escapeAttribute("a&b\u00a0c\nd\re\"f'g", 39) = "a&amp;b&nbsp;c&#10;d&#13;e\"f&#39;g"
escapeAttribute("say \"hi\"", 39) = "say \"hi\""
escapeAttribute("c\"d\u00a0e", 34, true) = "c&quot;d\u00a0e"
escapeAttribute("a\u00a0b", 34, true) = "a\u00a0b"
escapeAttribute("a\u00a0b", 34) = "a&nbsp;b"
escapeAttribute("&c &amp", 34, true) = "&c &amp;amp"
escapeText("plain \"text\" and 'quotes'") = "plain \"text\" and 'quotes'"
escapeText("a & b < c > d\u00a0e\nf\rg") = "a &amp; b &lt; c &gt; d&nbsp;e&#10;f&#13;g"
asciiLowercase("DIV") = "div"
asciiLowercase("\u212a") = "\u212a"
asciiLowercase("already lower") = "already lower"
stripAsciiWhitespace(" \t\n x \f\r") = "x"
stripAsciiWhitespace("\u00a0x\u00a0") = "\u00a0x\u00a0"
keepTemplateOpenersEscaped("<p>{{a}} {{b}}</p>", "&lt;p>{{a}} &#123;{b}}", true) = "<p>{{a}} &#123;{b}}</p>"
keepTemplateOpenersEscaped("<p>{{a}} {{b}}</p>", "&#123;{a}} &#123;{b}}", true) = "<p>&#123;{a}} &#123;{b}}</p>"
keepTemplateOpenersEscaped("<p>{{a}}</p>", "&lt;p>{{a}}", true) = "<p>{{a}}</p>"
keepTemplateOpenersEscaped("${{", "&#36;{{", true) = "&#36;{{"
keepTemplateOpenersEscaped("{{{", "{{&#123;", true) = "{{&#123;"
keepTemplateOpenersEscaped("{{x}}", "<!--&#35;", true) = "&#123;{x}}"
keepTemplateOpenersEscaped("{{a}} {{b}} ${c}", "{{a}} &#123;{b}}", true) = "&#123;{a}} &#123;{b}} &#36;{c}"
keepTemplateOpenersEscaped("{{b}}", "&lt;!--{{a}}--&gt;&#123;{b}}", true, true) = "&#123;{b}}"
keepTemplateOpenersEscaped("{{b}}", "&lt;!--{{a}}--&gt;{{b}} &amp;", true, true) = "{{b}}"
keepTemplateOpenersEscaped("{{a}}", "{{a}}", true, true) = "{{a}}"
buildHeadTags({"meta":{"charset":"utf-8","viewport":"width=device-width","og:x":"1"},"base":"/","title":"A & B"}) = "<meta charset=\"utf-8\"><base href=\"/\"><meta name=\"viewport\" content=\"width=device-width\"><meta property=\"og:x\" content=\"1\"><title>A &amp; B</title>"
buildHeadTags({}) = ""
buildHeadTags({"meta":{"author":"me"},"title":""}) = "<meta name=\"author\" content=\"me\">"
metaTag("og:title", "A \"B\"") = "<meta property=\"og:title\" content=\"A &quot;B&quot;\">"
metaTag("description", "x&y") = "<meta name=\"description\" content=\"x&amp;y\">"
baseTag("/x/") = "<base href=\"/x/\">"
baseTag({"href":"/y","target":"_top"}) = "<base href=\"/y\" target=\"_top\">"
baseTag({"href":"/z"}) = "<base href=\"/z\">"
pickTransforms({"collapseBooleanAttributes":false,"comments":false}) = {"collapseBooleanAttributes":false,"comments":false}
pickTransforms({}) = undefined
```
