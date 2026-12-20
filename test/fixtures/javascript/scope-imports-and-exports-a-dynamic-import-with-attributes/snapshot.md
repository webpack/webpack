## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] ([16,17] string[17,20|18,19]="m" ,[20,21] {[22,23] with[24,28] :[28,29] {[30,31] name[32,36] :[36,37] string[38,44|39,43]="json" }[45,46] }[47,48] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: VariableDeclaration[0,50] kind="const"
    declarations: VariableDeclarator[6,49]
      id: Identifier[6,7] name="p"
      init: ImportExpression[10,49]
        source: Literal[17,20] value="m" raw="'m'"
        options: ObjectExpression[22,48]
          properties: Property[24,46] kind="init"
            key: Identifier[24,28] name="with"
            value: ObjectExpression[30,46]
              properties: Property[32,44] kind="init"
                key: Identifier[32,36] name="type"
                value: Literal[38,44] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
const p = import("m", { with: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
const p=import("m",{with:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
const p = import('m', { with: { type: 'json' } });
```
