## tokenizes: tokens

```
enter:code-fenced[0,29] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,25] exit:code-fenced-value[4,25] enter:code-fenced-fence[25,29] enter:code-fenced-fence-sequence[25,28] exit:code-fenced-fence-sequence[25,28] exit:code-fenced-fence[25,29] exit:code-fenced[0,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:html-flow[30,56] exit:html-flow[30,56] enter:line-ending-blank[56,57] exit:line-ending-blank[56,57] enter:html-flow[57,77] exit:html-flow[57,77] enter:line-ending-blank[77,78] exit:line-ending-blank[77,78] enter:code-fenced[78,96] enter:code-fenced-fence[78,84] enter:code-fenced-fence-sequence[80,83] exit:code-fenced-fence-sequence[80,83] exit:code-fenced-fence[78,84] enter:code-fenced-value[84,90] exit:code-fenced-value[84,90] enter:code-fenced-fence[90,96] enter:code-fenced-fence-sequence[92,95] exit:code-fenced-fence-sequence[92,95] exit:code-fenced-fence[90,96] exit:code-fenced[78,96] enter:line-ending-blank[96,97] exit:line-ending-blank[96,97] enter:list-unordered[97,105] enter:list-item[97,105] enter:list-item-prefix[97,98] enter:list-item-marker[97,98] exit:list-item-marker[97,98] exit:list-item-prefix[97,98] enter:chunk-text[98,104] enter:data[98,104] exit:data[98,104] exit:chunk-text[98,104] exit:list-item[97,105] exit:list-unordered[97,105] end=105
```

## parses: tree

```
Root[0,105]
  children[0]: Code[0,29] value="-\titem\n1.\titem\n\t\tfoo\n"
  children[1]: Html[30,56] value="<script>\n-\titem\n</script>\n"
  children[2]: Html[57,77] value="<div>\n-\titem\n</div>\n"
  children[3]: Code[78,96] value="  \tfoo\n"
  children[4]: List[97,105]
    children: ListItem[97,105]
      children: Code[98,105] value="  \tfoo\n" indented
```

## prints {"mode":"beautify"}: code

````
```
-	item
1.	item
		foo
```

<script>
-	item
</script>

<div>
-	item
</div>

```
  	foo
```

-       	foo

````

## prints {"mode":"copy"}: code

````
```
-	item
1.	item
		foo
```

<script>
-	item
</script>

<div>
-	item
</div>

  ```
		foo
  ```

-			foo

````
