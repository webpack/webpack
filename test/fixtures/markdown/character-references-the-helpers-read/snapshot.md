## answers its calls: answers

```
decodeMarkdownEntities("a &amp; b") = "a & b"
decodeMarkdownEntities("a & b") = "a & b"
decodeMarkdownEntities("a &unknown; b") = "a &unknown; b"
decodeMarkdownEntities("&#0;") = "�"
decodeMarkdownEntities("&#x110000;") = "�"
decodeMarkdownEntities("&#xD800;") = "�"
decodeMarkdownEntities("&#x1F4A9;") = "💩"
decodeMarkdownEscapes("a\\*b") = "a*b"
decodeMarkdownEscapes("a\\b") = "a\\b"
readCharacterReference("&lt;", 0) = {"value":"<","end":4}
readCharacterReference("&;", 0) = null
readCharacterReference("&#;", 0) = null
readCharacterReference("&#x;", 0) = null
```

## tokenizes: tokens

```
enter:paragraph[0,76] enter:chunk-text[0,75] enter:data[0,68] exit:data[0,68] enter:character-escape[68,70] exit:character-escape[68,70] enter:data[70,75] exit:data[70,75] exit:chunk-text[0,75] exit:paragraph[0,76] end=76
```

## parses: tree

```
Root[0,76]
  children: Paragraph[0,76]
    children[0]: Text[0,2] value="a "
    children[1]: Text[2,7] value="&"
    children[2]: Text[7,20] value=" b &unknown; "
    children[3]: Text[20,24] value="�"
    children[4]: Text[24,25] value=" "
    children[5]: Text[25,35] value="�"
    children[6]: Text[35,36] value=" "
    children[7]: Text[36,44] value="�"
    children[8]: Text[44,45] value=" "
    children[9]: Text[45,54] value="💩"
    children[10]: Text[54,68] value=" &; &#; &#x; a"
    children[11]: Text[68,70] value="*"
    children[12]: Text[70,75] value="b a\\b"
```

## prints {"mode":"beautify"}: code

```
a &amp; b &unknown; &#0; &#x110000; &#xD800; &#x1F4A9; &; &#; &#x; a\*b a\b
```

## prints {"mode":"copy"}: code

```
a &amp; b &unknown; &#0; &#x110000; &#xD800; &#x1F4A9; &; &#; &#x; a\*b a\b

```
