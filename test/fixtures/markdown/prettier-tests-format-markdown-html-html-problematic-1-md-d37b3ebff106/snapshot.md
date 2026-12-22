## tokenizes: tokens

```
enter:html-flow[0,5] exit:html-flow[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,173] enter:chunk-text[6,172] enter:data[6,172] exit:data[6,172] exit:chunk-text[6,172] exit:paragraph[6,173] enter:line-ending-blank[173,174] exit:line-ending-blank[173,174] enter:paragraph[174,253] enter:chunk-text[174,252] enter:data[174,198] exit:data[174,198] enter:code-text[198,210] enter:code-text-sequence[198,199] exit:code-text-sequence[198,199] enter:code-text-data[199,209] exit:code-text-data[199,209] enter:code-text-sequence[209,210] exit:code-text-sequence[209,210] exit:code-text[198,210] enter:data[210,252] exit:data[210,252] exit:chunk-text[174,252] exit:paragraph[174,253] enter:line-ending-blank[253,254] exit:line-ending-blank[253,254] enter:paragraph[254,549] enter:chunk-text[254,548] enter:data[254,548] exit:data[254,548] exit:chunk-text[254,548] exit:paragraph[254,549] enter:line-ending-blank[549,550] exit:line-ending-blank[549,550] enter:paragraph[550,567] enter:chunk-text[550,566] enter:data[550,566] exit:data[550,566] exit:chunk-text[550,566] exit:paragraph[550,567] enter:line-ending-blank[567,568] exit:line-ending-blank[567,568] enter:paragraph[568,572] enter:chunk-text[568,571] enter:data[568,571] exit:data[568,571] exit:chunk-text[568,571] exit:paragraph[568,572] enter:line-ending-blank[572,573] exit:line-ending-blank[572,573] enter:html-flow[573,607] exit:html-flow[573,607] enter:line-ending-blank[607,608] exit:line-ending-blank[607,608] enter:atx-heading[608,631] enter:atx-heading-sequence[608,611] exit:atx-heading-sequence[608,611] enter:atx-heading-text[612,630] enter:chunk-text[612,630] enter:data[612,630] exit:data[612,630] exit:chunk-text[612,630] exit:atx-heading-text[612,630] exit:atx-heading[608,631] enter:list-unordered[631,737] enter:list-item[631,737] enter:list-item-prefix[631,632] enter:list-item-marker[631,632] exit:list-item-marker[631,632] exit:list-item-prefix[631,632] enter:chunk-text[633,680] enter:data[633,644] exit:data[633,644] enter:data[644,680] exit:data[644,680] exit:chunk-text[633,680] enter:list-unordered[683,737] enter:list-item[683,737] enter:list-item-prefix[683,684] enter:list-item-marker[683,684] exit:list-item-marker[683,684] exit:list-item-prefix[683,684] enter:chunk-text[685,725] enter:data[685,725] exit:data[685,725] exit:chunk-text[685,725] enter:chunk-text[726,736] enter:html-text[726,736] exit:html-text[726,736] exit:chunk-text[726,736] exit:list-item[683,737] exit:list-unordered[683,737] exit:list-item[631,737] exit:list-unordered[631,737] enter:line-ending-blank[737,738] exit:line-ending-blank[737,738] enter:thematic-break[738,742] exit:thematic-break[738,742] enter:line-ending-blank[742,743] exit:line-ending-blank[742,743] enter:html-flow[743,791] exit:html-flow[743,791] enter:line-ending-blank[791,792] exit:line-ending-blank[791,792] enter:html-flow[792,826] exit:html-flow[792,826] enter:line-ending-blank[826,827] exit:line-ending-blank[826,827] enter:atx-heading[827,850] enter:atx-heading-sequence[827,830] exit:atx-heading-sequence[827,830] enter:atx-heading-text[831,849] enter:chunk-text[831,849] enter:data[831,849] exit:data[831,849] exit:chunk-text[831,849] exit:atx-heading-text[831,849] exit:atx-heading[827,850] enter:list-unordered[850,945] enter:list-item[850,945] enter:list-item-prefix[850,851] enter:list-item-marker[850,851] exit:list-item-marker[850,851] exit:list-item-prefix[850,851] enter:chunk-text[852,899] enter:data[852,863] exit:data[852,863] enter:data[863,899] exit:data[863,899] exit:chunk-text[852,899] enter:list-unordered[902,945] enter:list-item[902,945] enter:list-item-prefix[902,903] enter:list-item-marker[902,903] exit:list-item-marker[902,903] exit:list-item-prefix[902,903] enter:chunk-text[904,944] enter:data[904,944] exit:data[904,944] exit:chunk-text[904,944] exit:list-item[902,945] exit:list-unordered[902,945] exit:list-item[850,945] exit:list-unordered[850,945] enter:line-ending-blank[945,946] exit:line-ending-blank[945,946] enter:html-flow[946,957] exit:html-flow[946,957] end=957
```

## parses: tree

```
Root[0,957]
  children[0]: Html[0,572] value="<!--\n\nThe following takes from https://github.com/microsoft/vscode/blob/b949969d71c3788856872a52e3bc6441292046f9/.github/prompts/setup-environment.prompt.md?plain=1#L30-L43\n\nAccording to commonmark `</example>` should be parsed as part of the list item\n\nhttps://spec.commonmark.org/dingus/?text=%3Cexample%3E%0A%23%23%20Installation%20Summary%0A%0A%23%23%23%20%E2%9D%93%20Unable%20to%20Verify%0A-%20ToolName%20-%20%5BReason%20why%20it%20couldn%27t%20be%20verified%5D%0A%20%20-%20%5BManual%20verification%20instructions%20steps%5D%0A%3C%2Fexample%3E\n\nBut ... whatever\n\n-->\n"
  children[1]: Html[573,607] value="<example>\n## Installation Summary\n"
  children[2]: Heading[608,631] value=3
    children: Text[612,630] value="❓ Unable to Verify"
  children[3]: List[631,737]
    children: ListItem[631,737]
      children[0]: Paragraph[633,681]
        children: Text[633,680] value="ToolName - [Reason why it couldn't be verified]"
      children[1]: List[683,737]
        children: ListItem[683,737]
          children: Paragraph[685,737]
            children[0]: Text[685,725] value="[Manual verification instructions steps]"
            children[1]: Text[725,726] value="\n"
            children[2]: Html[726,736] value="</example>"
  children[4]: ThematicBreak[738,742]
  children[5]: Html[743,791] value="<!--\nAdded a blank line before `</example>`\n-->\n"
  children[6]: Html[792,826] value="<example>\n## Installation Summary\n"
  children[7]: Heading[827,850] value=3
    children: Text[831,849] value="❓ Unable to Verify"
  children[8]: List[850,945]
    children: ListItem[850,945]
      children[0]: Paragraph[852,900]
        children: Text[852,899] value="ToolName - [Reason why it couldn't be verified]"
      children[1]: List[902,945]
        children: ListItem[902,945]
          children: Paragraph[904,945]
            children: Text[904,944] value="[Manual verification instructions steps]"
  children[9]: Html[946,957] value="</example>\n"
```

## prints {"mode":"beautify"}: code

```
<!--

The following takes from https://github.com/microsoft/vscode/blob/b949969d71c3788856872a52e3bc6441292046f9/.github/prompts/setup-environment.prompt.md?plain=1#L30-L43

According to commonmark `</example>` should be parsed as part of the list item

https://spec.commonmark.org/dingus/?text=%3Cexample%3E%0A%23%23%20Installation%20Summary%0A%0A%23%23%23%20%E2%9D%93%20Unable%20to%20Verify%0A-%20ToolName%20-%20%5BReason%20why%20it%20couldn%27t%20be%20verified%5D%0A%20%20-%20%5BManual%20verification%20instructions%20steps%5D%0A%3C%2Fexample%3E

But ... whatever

-->

<example>
## Installation Summary

### ❓ Unable to Verify

- ToolName - [Reason why it couldn't be verified]
  - [Manual verification instructions steps]
</example>

***

<!--
Added a blank line before `</example>`
-->

<example>
## Installation Summary

### ❓ Unable to Verify

- ToolName - [Reason why it couldn't be verified]
  - [Manual verification instructions steps]

</example>

```

## prints {"mode":"copy"}: code

```
<!--

The following takes from https://github.com/microsoft/vscode/blob/b949969d71c3788856872a52e3bc6441292046f9/.github/prompts/setup-environment.prompt.md?plain=1#L30-L43

According to commonmark `</example>` should be parsed as part of the list item

https://spec.commonmark.org/dingus/?text=%3Cexample%3E%0A%23%23%20Installation%20Summary%0A%0A%23%23%23%20%E2%9D%93%20Unable%20to%20Verify%0A-%20ToolName%20-%20%5BReason%20why%20it%20couldn%27t%20be%20verified%5D%0A%20%20-%20%5BManual%20verification%20instructions%20steps%5D%0A%3C%2Fexample%3E

But ... whatever

-->

<example>
## Installation Summary

### ❓ Unable to Verify
- ToolName - [Reason why it couldn't be verified]
  - [Manual verification instructions steps]
</example>

---

<!--
Added a blank line before `</example>`
-->

<example>
## Installation Summary

### ❓ Unable to Verify
- ToolName - [Reason why it couldn't be verified]
  - [Manual verification instructions steps]

</example>

```
