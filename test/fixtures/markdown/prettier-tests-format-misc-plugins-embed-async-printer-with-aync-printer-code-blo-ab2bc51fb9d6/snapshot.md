## tokenizes: tokens

```
enter:code-fenced[0,146] enter:code-fenced-fence[0,17] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,16] exit:code-fenced-fence-info[3,16] exit:code-fenced-fence[0,17] enter:code-fenced-value[17,142] exit:code-fenced-value[17,142] enter:code-fenced-fence[142,146] enter:code-fenced-fence-sequence[142,145] exit:code-fenced-fence-sequence[142,145] exit:code-fenced-fence[142,146] exit:code-fenced[0,146] enter:line-ending-blank[146,147] exit:line-ending-blank[146,147] enter:code-fenced[147,202] enter:code-fenced-fence[147,166] enter:code-fenced-fence-sequence[147,150] exit:code-fenced-fence-sequence[147,150] enter:code-fenced-fence-info[150,165] exit:code-fenced-fence-info[150,165] exit:code-fenced-fence[147,166] enter:code-fenced-value[166,198] exit:code-fenced-value[166,198] enter:code-fenced-fence[198,202] enter:code-fenced-fence-sequence[198,201] exit:code-fenced-fence-sequence[198,201] exit:code-fenced-fence[198,202] exit:code-fenced[147,202] end=202
```

## parses: tree

```
Root[0,202]
  children[0]: Code[0,146] name="async-printer" value="{\n  \"preprocess\": \"This    text   will be    lowercased.\",\n  \"print\": \"This    text   will be      whitespace-normalized.\"\n}\n" lang[3,16]
  children[1]: Code[147,202] name="uppercase-rocks" value="This text should be uppercased.\n" lang[150,165]
```

## prints {"mode":"beautify"}: code

````
```async-printer
{
  "preprocess": "This    text   will be    lowercased.",
  "print": "This    text   will be      whitespace-normalized."
}
```

```uppercase-rocks
This text should be uppercased.
```
````

## prints {"mode":"copy"}: code

````
```async-printer
{
  "preprocess": "This    text   will be    lowercased.",
  "print": "This    text   will be      whitespace-normalized."
}
```

```uppercase-rocks
This text should be uppercased.
```

````
