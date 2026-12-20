## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,63] enter:chunk-text[6,62] enter:data[6,62] exit:data[6,62] exit:chunk-text[6,62] exit:paragraph[6,63] enter:line-ending-blank[63,64] exit:line-ending-blank[63,64] enter:paragraph[64,69] enter:chunk-text[64,68] enter:data[64,68] exit:data[64,68] exit:chunk-text[64,68] exit:paragraph[64,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:paragraph[70,211] enter:chunk-text[70,210] enter:data[70,210] exit:data[70,210] exit:chunk-text[70,210] exit:paragraph[70,211] enter:line-ending-blank[211,212] exit:line-ending-blank[211,212] enter:paragraph[212,217] enter:chunk-text[212,216] enter:data[212,216] exit:data[212,216] exit:chunk-text[212,216] exit:paragraph[212,217] end=217
```

## parses: tree

```
Root[0,217]
  children[0]: Paragraph[0,5]
    children: Text[0,4] value="Text"
  children[1]: Paragraph[6,63]
    children[0]: Text[6,50] value="| Specify the selected option : | Option 1 |"
    children[1]: Text[50,51] value="\n"
    children[2]: Text[51,62] value="|:--| --- |"
  children[2]: Paragraph[64,69]
    children: Text[64,68] value="Text"
  children[3]: Paragraph[70,211]
    children[0]: Text[70,200] value="|    Should print as compact table when --proseWrap=never|a long long long long long long long long long long long long long head|"
    children[1]: Text[200,201] value="\n"
    children[2]: Text[201,210] value="|---|--:|"
  children[4]: Paragraph[212,217]
    children: Text[212,216] value="Text"
```

## prints {"mode":"beautify"}: code

```
Text

| Specify the selected option : | Option 1 |
|:--| --- |

Text

|    Should print as compact table when --proseWrap=never|a long long long long long long long long long long long long long head|
|---|--:|

Text
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
Text

| Specify the selected option : | Option 1 |
| :--- | --- |

Text

| Should print as compact table when --proseWrap=never | a long long long long long long long long long long long long long head |
| --- | ---: |

Text
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
Text

| Specify the selected option : | Option 1 |
| :--- | --- |

Text

| Should print as compact table when --proseWrap=never | a long long long long long long long long long long long long long head |
| --- | ---: |

Text
```

## prints {"mode":"copy"}: code

```
Text

| Specify the selected option : | Option 1 |
|:--| --- |

Text

|    Should print as compact table when --proseWrap=never|a long long long long long long long long long long long long long head|
|---|--:|

Text

```
