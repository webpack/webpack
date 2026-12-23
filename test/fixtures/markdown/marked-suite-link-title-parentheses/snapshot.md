## tokenizes: tokens

```
enter:paragraph[0,32] enter:chunk-text[0,31] enter:data[0,31] exit:data[0,31] exit:chunk-text[0,31] exit:paragraph[0,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,65] enter:chunk-text[33,64] enter:data[33,34] exit:data[33,34] enter:data[34,64] exit:data[34,64] exit:chunk-text[33,64] exit:paragraph[33,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,100] enter:chunk-text[66,99] enter:link[66,99] enter:label-link[66,73] enter:label-marker[66,67] exit:label-marker[66,67] enter:label-text[67,72] enter:chunk-text[67,72] enter:data[67,72] exit:data[67,72] exit:chunk-text[67,72] exit:label-text[67,72] enter:label-marker[72,73] exit:label-marker[72,73] exit:label-link[66,73] enter:resource[73,99] enter:resource-destination[74,78] exit:resource-destination[74,78] enter:resource-title[80,97] exit:resource-title[80,97] exit:resource[73,99] exit:link[66,99] exit:chunk-text[66,99] exit:paragraph[66,100] enter:line-ending-blank[100,101] exit:line-ending-blank[100,101] enter:paragraph[101,133] enter:chunk-text[101,132] enter:link[101,132] enter:label-link[101,108] enter:label-marker[101,102] exit:label-marker[101,102] enter:label-text[102,107] enter:chunk-text[102,107] enter:data[102,107] exit:data[102,107] exit:chunk-text[102,107] exit:label-text[102,107] enter:label-marker[107,108] exit:label-marker[107,108] exit:label-link[101,108] enter:resource[108,132] enter:resource-destination[109,113] exit:resource-destination[109,113] enter:resource-title[115,130] exit:resource-title[115,130] exit:resource[108,132] exit:link[101,132] exit:chunk-text[101,132] exit:paragraph[101,133] end=133
```

## parses: tree

```
Root[0,133]
  children[0]: Paragraph[0,32]
    children: Text[0,31] value="[guide](/doc (see (section 2)))"
  children[1]: Paragraph[33,65]
    children: Text[33,64] value="![logo](logo.png (version (2)))"
  children[2]: Paragraph[66,100]
    children: Link[66,99] url[74,78] title[80,97]
      children: Text[67,72] value="guide"
  children[3]: Paragraph[101,133]
    children: Link[101,132] url[109,113] title[115,130]
      children: Text[102,107] value="guide"
```

## prints {"mode":"beautify"}: code

```
[guide](/doc (see (section 2)))

![logo](logo.png (version (2)))

[guide](/doc "see (section 2)")

[guide](/doc "see (section 2)")
```

## prints {"mode":"copy"}: code

```
[guide](/doc (see (section 2)))

![logo](logo.png (version (2)))

[guide](/doc (see \(section 2\)))

[guide](/doc "see (section 2)")

```
