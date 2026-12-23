## tokenizes: tokens

```
enter:list-ordered[0,181] enter:list-item[0,54] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,22] enter:data[3,22] exit:data[3,22] exit:chunk-text[3,22] enter:chunk-text[26,29] enter:data[26,29] exit:data[26,29] exit:chunk-text[26,29] enter:chunk-text[33,37] enter:data[33,37] exit:data[33,37] exit:chunk-text[33,37] enter:line-ending-blank[38,42] exit:line-ending-blank[38,42] enter:chunk-text[45,46] enter:data[45,46] exit:data[45,46] exit:chunk-text[45,46] enter:chunk-text[50,53] enter:data[50,53] exit:data[50,53] exit:chunk-text[50,53] exit:list-item[0,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:list-item[55,140] enter:list-item-prefix[55,57] enter:list-item-value[55,56] exit:list-item-value[55,56] enter:list-item-marker[56,57] exit:list-item-marker[56,57] exit:list-item-prefix[55,57] enter:chunk-text[58,71] enter:data[58,71] exit:data[58,71] exit:chunk-text[58,71] enter:chunk-text[75,78] enter:data[75,78] exit:data[75,78] exit:chunk-text[75,78] enter:chunk-text[82,86] enter:data[82,86] exit:data[82,86] exit:chunk-text[82,86] enter:line-ending-blank[87,91] exit:line-ending-blank[87,91] enter:line-ending-blank[91,95] exit:line-ending-blank[91,95] enter:chunk-text[98,99] enter:data[98,99] exit:data[98,99] exit:chunk-text[98,99] enter:chunk-text[103,106] enter:data[103,106] exit:data[103,106] exit:chunk-text[103,106] enter:chunk-text[110,139] enter:data[110,139] exit:data[110,139] exit:chunk-text[110,139] exit:list-item[55,140] enter:line-ending-blank[140,141] exit:line-ending-blank[140,141] enter:list-item[141,181] enter:list-item-prefix[141,143] enter:list-item-value[141,142] exit:list-item-value[141,142] enter:list-item-marker[142,143] exit:list-item-marker[142,143] exit:list-item-prefix[141,143] enter:chunk-text[144,149] enter:data[144,149] exit:data[144,149] exit:chunk-text[144,149] enter:chunk-text[153,156] enter:data[153,156] exit:data[153,156] exit:chunk-text[153,156] enter:chunk-text[160,164] enter:data[160,164] exit:data[160,164] exit:chunk-text[160,164] enter:line-ending-blank[165,169] exit:line-ending-blank[165,169] enter:chunk-text[172,173] enter:data[172,173] exit:data[172,173] exit:chunk-text[172,173] enter:chunk-text[177,180] enter:data[177,180] exit:data[177,180] exit:chunk-text[177,180] exit:list-item[141,181] exit:list-ordered[0,181] enter:line-ending-blank[181,182] exit:line-ending-blank[181,182] end=182
```

## parses: tree

```
Root[0,182]
  children: List[0,181] value=1 ordered spread
    children[0]: ListItem[0,54]
      children[0]: Paragraph[3,23]
        children: Text[3,22] value="code with blankline"
      children[1]: Code[26,54] value="if {\n\n}\n"
    children[1]: ListItem[55,140]
      children[0]: Paragraph[58,72]
        children: Text[58,71] value="code and text"
      children[1]: Code[75,107] value="if {\n\n\n}\n"
      children[2]: Paragraph[110,140]
        children: Text[110,139] value="text after fenced code block."
    children[2]: ListItem[141,181]
      children[0]: Paragraph[144,150]
        children: Text[144,149] value="tilde"
      children[1]: Code[153,181] value="if {\n\n}\n"
```

## prints {"mode":"beautify"}: code

````
1. code with blankline
   ```
   if {
   
   }
   ```

2. code and text
   ```
   if {
   
   
   }
   ```
   text after fenced code block.

3. tilde
   ```
   if {
   
   }
   ```
````

## prints {"mode":"copy"}: code

````
1. code with blankline
   ```
   if {
   
   }
   ```

2. code and text
   ```
   if {
   
   
   }
   ```
   text after fenced code block.

3. tilde
   ~~~
   if {
   
   }
   ~~~


````
