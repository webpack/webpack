## tokenizes: tokens

```
enter:paragraph[0,84] enter:chunk-text[0,83] enter:link[0,83] enter:label-link[0,10] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,9] enter:chunk-text[1,9] enter:data[1,9] exit:data[1,9] exit:chunk-text[1,9] exit:label-text[1,9] enter:label-marker[9,10] exit:label-marker[9,10] exit:label-link[0,10] enter:resource[10,83] enter:resource-destination[11,82] exit:resource-destination[11,82] exit:resource[10,83] exit:link[0,83] exit:chunk-text[0,83] exit:paragraph[0,84] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:paragraph[85,121] enter:chunk-text[85,120] enter:link[85,120] enter:label-link[85,95] enter:label-marker[85,86] exit:label-marker[85,86] enter:label-text[86,94] enter:chunk-text[86,94] enter:data[86,94] exit:data[86,94] exit:chunk-text[86,94] exit:label-text[86,94] enter:label-marker[94,95] exit:label-marker[94,95] exit:label-link[85,95] enter:resource[95,120] enter:resource-destination[96,119] exit:resource-destination[96,119] exit:resource[95,120] exit:link[85,120] exit:chunk-text[85,120] exit:paragraph[85,121] enter:line-ending-blank[121,122] exit:line-ending-blank[121,122] enter:paragraph[122,163] enter:chunk-text[122,162] enter:link[122,162] enter:label-link[122,132] enter:label-marker[122,123] exit:label-marker[122,123] enter:label-text[123,131] enter:chunk-text[123,131] enter:data[123,131] exit:data[123,131] exit:chunk-text[123,131] exit:label-text[123,131] enter:label-marker[131,132] exit:label-marker[131,132] exit:label-link[122,132] enter:resource[132,162] enter:resource-destination[133,161] exit:resource-destination[133,161] exit:resource[132,162] exit:link[122,162] exit:chunk-text[122,162] exit:paragraph[122,163] enter:line-ending-blank[163,164] exit:line-ending-blank[163,164] enter:paragraph[164,201] enter:chunk-text[164,200] enter:link[164,200] enter:label-link[164,174] enter:label-marker[164,165] exit:label-marker[164,165] enter:label-text[165,173] enter:chunk-text[165,173] enter:data[165,173] exit:data[165,173] exit:chunk-text[165,173] exit:label-text[165,173] enter:label-marker[173,174] exit:label-marker[173,174] exit:label-link[164,174] enter:resource[174,200] enter:resource-destination[175,199] exit:resource-destination[175,199] exit:resource[174,200] exit:link[164,200] exit:chunk-text[164,200] exit:paragraph[164,201] end=201
```

## parses: tree

```
Root[0,201]
  children[0]: Paragraph[0,84]
    children: Link[0,83] url[11,82]
      children: Text[1,9] value="xss link"
  children[1]: Paragraph[85,121]
    children: Link[85,120] url[96,119]
      children: Text[86,94] value="xss link"
  children[2]: Paragraph[122,163]
    children: Link[122,162] url[133,161]
      children: Text[123,131] value="xss link"
  children[3]: Paragraph[164,201]
    children: Link[164,200] url[175,199]
      children: Text[165,173] value="xss link"
```

## prints {"mode":"beautify"}: code

```
[xss link](<"\>\<script\>alert("xss")\</script\>>)

[xss link](<Javascript:alert(1)>)

[xss link](<&amp;#74;avascript:alert(1)>)

[xss link](<&amp;#74;avascript:alert(1)>)
```

## prints {"mode":"copy"}: code

```
[xss link](&#34;&#62;&#60;script&#62;alert&#40;&#34;xss&#34;&#41;&#60;/script&#62;)

[xss link](&#74;avascript:alert(1))

[xss link](&#x26;#74;avascript:alert(1))

[xss link](\&#74;avascript:alert(1))

```
