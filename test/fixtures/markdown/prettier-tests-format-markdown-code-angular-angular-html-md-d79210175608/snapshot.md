## tokenizes: tokens

```
enter:code-fenced[0,219] enter:code-fenced-fence[0,16] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,15] exit:code-fenced-fence-info[3,15] exit:code-fenced-fence[0,16] enter:code-fenced-value[16,215] exit:code-fenced-value[16,215] enter:code-fenced-fence[215,219] enter:code-fenced-fence-sequence[215,218] exit:code-fenced-fence-sequence[215,218] exit:code-fenced-fence[215,219] exit:code-fenced[0,219] end=219
```

## parses: tree

```
Root[0,219]
  children: Code[0,219] name="angular-html" value="@if (orderForm.couponCode().disabled()) {\n      <div class=\"info\">\n        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {\n<p>{{ reason.message }}</p>\n        }</div>\n    }\n" lang[3,15]
```

## prints {"mode":"beautify"}: code

````
```angular-html
@if (orderForm.couponCode().disabled()) {
      <div class="info">
        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {
<p>{{ reason.message }}</p>
        }</div>
    }
```
````

## prints {"mode":"copy"}: code

````
```angular-html
@if (orderForm.couponCode().disabled()) {
      <div class="info">
        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {
<p>{{ reason.message }}</p>
        }</div>
    }
```

````
