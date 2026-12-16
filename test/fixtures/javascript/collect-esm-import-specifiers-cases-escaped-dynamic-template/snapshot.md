## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,23]="./aAB\n" `[23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ImportExpression[0,25]
      source: TemplateLiteral[7,24]
        quasis: TemplateElement[8,23] value={"raw":"./a\\x41\\u{42}\\n","cooked":"./aAB\n"} tail
```

## prints {"mode":"beautify"}: code

```
import(`./a\x41\u{42}\n`);
```

## prints {"mode":"copy"}: code

```
import(`./a\x41\u{42}\n`);
```
