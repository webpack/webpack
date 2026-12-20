## tokenizes: tokens

```
enter:code-fenced[0,152] enter:code-fenced-fence[0,16] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,15] exit:code-fenced-fence-info[3,15] exit:code-fenced-fence[0,16] enter:code-fenced-value[16,148] exit:code-fenced-value[16,148] enter:code-fenced-fence[148,152] enter:code-fenced-fence-sequence[148,151] exit:code-fenced-fence-sequence[148,151] exit:code-fenced-fence[148,152] exit:code-fenced[0,152] end=152
```

## parses: tree

```
Root[0,152]
  children: Code[0,152] name="angular-html" value="        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {\n<p>{{ reason.message }}</p>\n        }</div>\n    }\n" lang[3,15]
```

## prints {"mode":"beautify"}: code

````
```angular-html
        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {
<p>{{ reason.message }}</p>
        }</div>
    }
```
````

## prints {"mode":"copy"}: code

````
```angular-html
        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {
<p>{{ reason.message }}</p>
        }</div>
    }
```

````
