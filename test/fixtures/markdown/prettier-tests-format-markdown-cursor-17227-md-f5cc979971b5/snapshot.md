## tokenizes: tokens

```
enter:atx-heading[0,15] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,14] enter:chunk-text[2,14] enter:data[2,14] exit:data[2,14] exit:chunk-text[2,14] exit:atx-heading-text[2,14] exit:atx-heading[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:code-fenced[16,318] enter:code-fenced-fence[16,30] enter:code-fenced-fence-sequence[16,19] exit:code-fenced-fence-sequence[16,19] enter:code-fenced-fence-info[19,29] exit:code-fenced-fence-info[19,29] exit:code-fenced-fence[16,30] enter:code-fenced-value[30,314] exit:code-fenced-value[30,314] enter:code-fenced-fence[314,318] enter:code-fenced-fence-sequence[314,317] exit:code-fenced-fence-sequence[314,317] exit:code-fenced-fence[314,318] exit:code-fenced[16,318] end=318
```

## parses: tree

```
Root[0,318]
  children[0]: Heading[0,15] value=1
    children: Text[2,14] value="Angular note"
  children[1]: Code[16,318] name="typescript" value="  import {Component} from '@angular/core';\n\n  @Component({\n    selector: 'app-root',\n    standalone: true,\n    imports: [],\n    template: `\n      <h1>\n\n      {{ title }}</h1>\n    `,\n    styleUrls: ['./app.component.css'],\n  })\n  export class AppComponent {\n    title = 'default';\n  }\n" lang[19,29]
```

## prints {"mode":"beautify"}: code

````
# Angular note

```typescript
  import {Component} from '@angular/core';

  @Component({
    selector: 'app-root',
    standalone: true,
    imports: [],
    template: `
      <h1>

      {{ title }}</h1>
    `,
    styleUrls: ['./app.component.css'],
  })
  export class AppComponent {
    title = 'default';
  }
```
````

## prints {"mode":"copy"}: code

````
# Angular note

```typescript
  import {Component} from '@angular/core';

  @Component({
    selector: 'app-root',
    standalone: true,
    imports: [],
    template: `
      <h1>

      {{ title }}</h1>
    `,
    styleUrls: ['./app.component.css'],
  })
  export class AppComponent {
    title = 'default';
  }
```

````
