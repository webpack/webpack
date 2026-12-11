## tokenizes: tokens

```
import[0,6] ([6,7] comment[7,20|9,18|7,9]/* `[21,22] template[22,26] `[26,27] comment[28,41|30,39|28,30]/* comment[42,57|44,55|42,44]/* )[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ExpressionStatement[0,58]
    expression: ImportExpression[0,58]
      source: TemplateLiteral[21,27]
        quasis: TemplateElement[22,26] value={"raw":"asdf","cooked":"asdf"} tail
```

## prints {"mode":"beautify"}: code

```
import(`asdf`);
```

## prints {"mode":"copy"}: code

```
import(/* comment */ `asdf` /* comment */ /* comment 2 */)
```
