## tokenizes: tokens

```
import[0,6] .[6,7] name[7,13] ([13,14] string[14,19|15,18]="foo" ,[19,20] {[21,22] name[23,27] :[27,28] string[29,34|30,33]="bar" }[35,36] )[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: ImportExpression[0,37] phase="source"
      source: Literal[14,19] value="foo" raw="\"foo\""
      options: ObjectExpression[21,36]
        properties: Property[23,34] kind="init"
          key: Identifier[23,27] name="type"
          value: Literal[29,34] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
import.source("foo", { type: "bar" });
```

## prints {"mode":"minify"}: code

```
import.source("foo",{type:"bar"});
```

## prints {"mode":"copy"}: code

```
import.source("foo", { type: "bar" });

```
