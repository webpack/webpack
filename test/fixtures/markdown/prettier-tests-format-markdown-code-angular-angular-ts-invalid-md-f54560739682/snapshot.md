## tokenizes: tokens

```
enter:code-fenced[0,294] enter:code-fenced-fence[0,14] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,13] exit:code-fenced-fence-info[3,13] exit:code-fenced-fence[0,14] enter:code-fenced-value[14,290] exit:code-fenced-value[14,290] enter:code-fenced-fence[290,294] enter:code-fenced-fence-sequence[290,293] exit:code-fenced-fence-sequence[290,293] exit:code-fenced-fence[290,294] exit:code-fenced[0,294] end=294
```

## parses: tree

```
Root[0,294]
  children: Code[0,294] name="angular-ts" value="        Ugly:string\n}\n\n@Component({template: `\n@if (orderForm.couponCode().disabled()) {\n      <div class=\"info\">\n        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {\n<p>{{ reason.message }}</p>\n        }</div>\n    }\n  `\n})\nexport class Order {\n}\n" lang[3,13]
```

## prints {"mode":"beautify"}: code

````
```angular-ts
        Ugly:string
}

@Component({template: `
@if (orderForm.couponCode().disabled()) {
      <div class="info">
        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {
<p>{{ reason.message }}</p>
        }</div>
    }
  `
})
export class Order {
}
```
````

## prints {"mode":"copy"}: code

````
```angular-ts
        Ugly:string
}

@Component({template: `
@if (orderForm.couponCode().disabled()) {
      <div class="info">
        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {
<p>{{ reason.message }}</p>
        }</div>
    }
  `
})
export class Order {
}
```

````
