## tokenizes: tokens

```
enter:code-fenced[0,20] enter:code-fenced-fence[0,5] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,5] enter:code-fenced-value[5,15] exit:code-fenced-value[5,15] enter:code-fenced-fence[15,20] enter:code-fenced-fence-sequence[15,18] exit:code-fenced-fence-sequence[15,18] exit:code-fenced-fence[15,20] exit:code-fenced[0,20] enter:code-indented[20,35] exit:code-indented[20,35] end=35
```

## parses: tree

````
Root[0,35]
  children[0]: Code[0,20] value="aaa\r\n```\r\n"
  children[1]: Code[20,35] value="foo\tbaz\t\tbim\r\n" indented
````

## prints {"mode":"beautify"}: code

`````
"````\naaa\r\n```\r\n````\n\n    foo\tbaz\t\tbim\r"
`````

## prints {"mode":"copy"}: code

````
"~~~\r\naaa\r\n```\r\n~~~\r\n\tfoo\tbaz\t\tbim\r\n"
````
