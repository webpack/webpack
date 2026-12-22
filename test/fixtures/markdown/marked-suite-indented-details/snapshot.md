## tokenizes: tokens

```
enter:html-flow[0,10] exit:html-flow[0,10] enter:line-ending-blank[10,13] exit:line-ending-blank[10,13] enter:atx-heading[13,26] enter:atx-heading-sequence[15,17] exit:atx-heading-sequence[15,17] enter:atx-heading-text[18,25] enter:chunk-text[18,25] enter:data[18,25] exit:data[18,25] exit:chunk-text[18,25] exit:atx-heading-text[18,25] exit:atx-heading[13,26] enter:html-flow[26,37] exit:html-flow[26,37] enter:line-ending-blank[37,40] exit:line-ending-blank[37,40] enter:atx-heading[40,53] enter:atx-heading-sequence[42,44] exit:atx-heading-sequence[42,44] enter:atx-heading-text[45,52] enter:chunk-text[45,52] enter:data[45,52] exit:data[45,52] exit:chunk-text[45,52] exit:atx-heading-text[45,52] exit:atx-heading[40,53] enter:html-flow[53,66] exit:html-flow[53,66] enter:line-ending-blank[66,69] exit:line-ending-blank[66,69] enter:atx-heading[69,82] enter:atx-heading-sequence[71,73] exit:atx-heading-sequence[71,73] enter:atx-heading-text[74,81] enter:chunk-text[74,81] enter:data[74,81] exit:data[74,81] exit:chunk-text[74,81] exit:atx-heading-text[74,81] exit:atx-heading[69,82] enter:html-flow[82,96] exit:html-flow[82,96] enter:line-ending-blank[96,99] exit:line-ending-blank[96,99] enter:atx-heading[99,112] enter:atx-heading-sequence[101,103] exit:atx-heading-sequence[101,103] enter:atx-heading-text[104,111] enter:chunk-text[104,111] enter:data[104,111] exit:data[104,111] exit:chunk-text[104,111] exit:atx-heading-text[104,111] exit:atx-heading[99,112] enter:html-flow[112,122] exit:html-flow[112,122] enter:line-ending-blank[122,124] exit:line-ending-blank[122,124] enter:code-indented[124,136] exit:code-indented[124,136] enter:html-flow[136,147] exit:html-flow[136,147] enter:line-ending-blank[147,149] exit:line-ending-blank[147,149] enter:code-indented[149,161] exit:code-indented[149,161] enter:html-flow[161,174] exit:html-flow[161,174] enter:line-ending-blank[174,176] exit:line-ending-blank[174,176] enter:code-indented[176,188] exit:code-indented[176,188] enter:html-flow[188,202] exit:html-flow[188,202] enter:line-ending-blank[202,204] exit:line-ending-blank[202,204] enter:code-indented[204,216] exit:code-indented[204,216] end=216
```

## parses: tree

```
Root[0,216]
  children[0]: Html[0,10] value="<details>\n"
  children[1]: Heading[13,26] value=2
    children: Text[18,25] value="Heading"
  children[2]: Html[26,37] value="</details>\n"
  children[3]: Heading[40,53] value=2
    children: Text[45,52] value="Heading"
  children[4]: Html[53,66] value="<custom-tag>\n"
  children[5]: Heading[69,82] value=2
    children: Text[74,81] value="Heading"
  children[6]: Html[82,96] value="</custom-tag>\n"
  children[7]: Heading[99,112] value=2
    children: Text[104,111] value="Heading"
  children[8]: Html[112,122] value="<details>\n"
  children[9]: Code[124,136] value="## Heading\n" indented
  children[10]: Html[136,147] value="</details>\n"
  children[11]: Code[149,161] value="## Heading\n" indented
  children[12]: Html[161,174] value="<custom-tag>\n"
  children[13]: Code[176,188] value="## Heading\n" indented
  children[14]: Html[188,202] value="</custom-tag>\n"
  children[15]: Code[204,216] value="## Heading\n" indented
```

## prints {"mode":"beautify"}: code

```
<details>

## Heading

</details>

## Heading

<custom-tag>

## Heading

</custom-tag>

## Heading

<details>

    ## Heading

</details>

    ## Heading

<custom-tag>

    ## Heading

</custom-tag>

    ## Heading

```

## prints {"mode":"copy"}: code

```
<details>
  
  ## Heading
</details>
  
  ## Heading
<custom-tag>
  
  ## Heading
</custom-tag>
  
  ## Heading
<details>
	
	## Heading
</details>
	
	## Heading
<custom-tag>
	
	## Heading
</custom-tag>
	
	## Heading

```
