## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:code-fenced[12,53] enter:code-fenced-fence[12,17] enter:code-fenced-fence-sequence[12,15] exit:code-fenced-fence-sequence[12,15] enter:code-fenced-fence-info[15,16] exit:code-fenced-fence-info[15,16] exit:code-fenced-fence[12,17] enter:code-fenced-value[17,49] exit:code-fenced-value[17,49] enter:code-fenced-fence[49,53] enter:code-fenced-fence-sequence[49,52] exit:code-fenced-fence-sequence[49,52] exit:code-fenced-fence[49,53] exit:code-fenced[12,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:paragraph[54,66] enter:chunk-text[54,65] enter:data[54,65] exit:data[54,65] exit:chunk-text[54,65] exit:paragraph[54,66] enter:code-fenced[66,104] enter:code-fenced-fence[66,71] enter:code-fenced-fence-sequence[66,69] exit:code-fenced-fence-sequence[66,69] enter:code-fenced-fence-info[69,70] exit:code-fenced-fence-info[69,70] exit:code-fenced-fence[66,71] enter:code-fenced-value[71,100] exit:code-fenced-value[71,100] enter:code-fenced-fence[100,104] enter:code-fenced-fence-sequence[100,103] exit:code-fenced-fence-sequence[100,103] exit:code-fenced-fence[100,104] exit:code-fenced[66,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,117] enter:chunk-text[105,116] enter:data[105,116] exit:data[105,116] exit:chunk-text[105,116] exit:paragraph[105,117] enter:code-fenced[117,153] enter:code-fenced-fence[117,124] enter:code-fenced-fence-sequence[117,120] exit:code-fenced-fence-sequence[117,120] enter:code-fenced-fence-info[120,123] exit:code-fenced-fence-info[120,123] exit:code-fenced-fence[117,124] enter:code-fenced-value[124,149] exit:code-fenced-value[124,149] enter:code-fenced-fence[149,153] enter:code-fenced-fence-sequence[149,152] exit:code-fenced-fence-sequence[149,152] exit:code-fenced-fence[149,153] exit:code-fenced[117,153] enter:line-ending-blank[153,154] exit:line-ending-blank[153,154] enter:paragraph[154,204] enter:chunk-text[154,203] enter:data[154,166] exit:data[154,166] enter:data[166,169] exit:data[166,169] enter:data[169,171] exit:data[169,171] enter:data[171,172] exit:data[171,172] enter:data[172,203] exit:data[172,203] exit:chunk-text[154,203] exit:paragraph[154,204] enter:code-fenced[204,274] enter:code-fenced-fence[204,208] enter:code-fenced-fence-sequence[204,207] exit:code-fenced-fence-sequence[204,207] exit:code-fenced-fence[204,208] enter:code-fenced-value[208,274] exit:code-fenced-value[208,274] exit:code-fenced[204,274] error[204,274]:unclosed-code-fence end=274
```

## parses: tree

````
Root[0,274]
  children[0]: Paragraph[0,12]
    children: Text[0,11] value="A paragraph"
  children[1]: Code[12,53] name="A" value="Here is code in\nbacktick fences\n" lang[15,16]
  children[2]: Paragraph[54,66]
    children: Text[54,65] value="B paragraph"
  children[3]: Code[66,104] name="B" value="Here is code in\ntilde fences\n" lang[69,70]
  children[4]: Paragraph[105,117]
    children: Text[105,116] value="C paragraph"
  children[5]: Code[117,153] name="`C~" value="Alternative\ntilde fences\n" lang[120,123]
  children[6]: Paragraph[154,204]
    children[0]: Text[154,165] value="D paragraph"
    children[1]: Text[165,166] value="\n"
    children[2]: Text[166,169] value="```"
    children[3]: Text[169,171] value="~D"
    children[4]: Text[171,172] value="`"
    children[5]: Text[172,173] value="\n"
    children[6]: Text[173,187] value="Invalid use of"
    children[7]: Text[187,188] value="\n"
    children[8]: Text[188,203] value="backtick fences"
  children[7]: Code[204,274] value="\nThis will be read as\npart of a codeblock\nthat ends with the file\n"
````

## prints {"mode":"beautify"}: code

````
A paragraph

```A
Here is code in
backtick fences
```

B paragraph

```B
Here is code in
tilde fences
```

C paragraph

~~~`C~
Alternative
tilde fences
~~~

D paragraph
\`\`\`~D`
Invalid use of
backtick fences

```

This will be read as
part of a codeblock
that ends with the file
```
````

## prints {"mode":"copy"}: code

````
A paragraph
```A
Here is code in
backtick fences
```

B paragraph
~~~B
Here is code in
tilde fences
~~~

C paragraph
~~~`C~
Alternative
tilde fences
~~~

D paragraph
```~D`
Invalid use of
backtick fences
```

This will be read as
part of a codeblock
that ends with the file

````
