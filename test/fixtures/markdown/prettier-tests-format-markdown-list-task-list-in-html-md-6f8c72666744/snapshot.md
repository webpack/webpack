## tokenizes: tokens

```
enter:html-flow[0,50] exit:html-flow[0,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:list-unordered[51,89] enter:list-item[51,89] enter:list-item-prefix[51,52] enter:list-item-marker[51,52] exit:list-item-marker[51,52] exit:list-item-prefix[51,52] enter:chunk-text[53,88] enter:data[53,88] exit:data[53,88] exit:chunk-text[53,88] exit:list-item[51,89] exit:list-unordered[51,89] enter:html-flow[89,150] exit:html-flow[89,150] enter:line-ending-blank[150,151] exit:line-ending-blank[150,151] enter:list-unordered[151,227] enter:list-item[151,189] enter:list-item-prefix[151,152] enter:list-item-marker[151,152] exit:list-item-marker[151,152] exit:list-item-prefix[151,152] enter:chunk-text[153,188] enter:data[153,188] exit:data[153,188] exit:chunk-text[153,188] exit:list-item[151,189] enter:list-item[189,227] enter:list-item-prefix[189,190] enter:list-item-marker[189,190] exit:list-item-marker[189,190] exit:list-item-prefix[189,190] enter:chunk-text[191,226] enter:data[191,226] exit:data[191,226] exit:chunk-text[191,226] exit:list-item[189,227] exit:list-unordered[151,227] enter:html-flow[227,238] exit:html-flow[227,238] end=238
```

## parses: tree

```
Root[0,238]
  children[0]: Html[0,50] value="<details>\n  <summary><h2>Checklist</h2></summary>\n"
  children[1]: List[51,89]
    children: ListItem[51,89]
      children: Paragraph[53,89]
        children: Text[53,88] value="[ ] I checked for duplicate issues."
  children[2]: Html[89,150] value="</details>\n<details>\n  <summary><h2>Checklist</h2></summary>\n"
  children[3]: List[151,227]
    children[0]: ListItem[151,189]
      children: Paragraph[153,189]
        children: Text[153,188] value="[ ] I checked for duplicate issues."
    children[1]: ListItem[189,227]
      children: Paragraph[191,227]
        children: Text[191,226] value="[ ] I checked for duplicate issues."
  children[4]: Html[227,238] value="</details>\n"
```

## prints {"mode":"beautify"}: code

```
<details>
  <summary><h2>Checklist</h2></summary>

- [ ] I checked for duplicate issues.

</details>
<details>
  <summary><h2>Checklist</h2></summary>

- [ ] I checked for duplicate issues.
- [ ] I checked for duplicate issues.

</details>

```

## prints {"mode":"copy"}: code

```
<details>
  <summary><h2>Checklist</h2></summary>

- [ ] I checked for duplicate issues.
</details>
<details>
  <summary><h2>Checklist</h2></summary>

- [ ] I checked for duplicate issues.
- [ ] I checked for duplicate issues.
</details>

```
