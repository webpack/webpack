## tokenizes: tokens

```
import[0,6] ([6,7] name[7,10] ,[10,11] comment[12,17|14,15|12,14]/* {[18,19] name[20,24] :[24,25] string[26,32|27,31]="json" }[33,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: ImportExpression[0,35]
      source: Identifier[7,10] name="foo"
      options: ObjectExpression[18,34]
        properties: Property[20,32] kind="init"
          key: Identifier[20,24] name="type"
          value: Literal[26,32] value="json" raw="'json'"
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
import(foo, /*c*/ { type: 'json' })
```
