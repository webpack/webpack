## tokenizes: tokens

```
import[0,6] ([6,7] name[7,10] ,[10,11] {[12,13] name[14,18] :[18,19] string[20,26|21,25]="json" }[27,28] )[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: ImportExpression[0,29]
      source: Identifier[7,10] name="foo"
      options: ObjectExpression[12,28]
        properties: Property[14,26] kind="init"
          key: Identifier[14,18] name="type"
          value: Literal[20,26] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
import(foo, { type: "json" });
```

## prints {"mode":"minify"}: code

```
import(foo,{type:"json"});
```

## prints {"mode":"copy"}: code

```
import(foo, { type: 'json' })
```
