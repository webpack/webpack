## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] import[12,18] ([18,19] string[19,25|20,24]="b.js" )[25,26] }[27,28] template[28,29] `[29,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: ImportExpression[0,31]
      source: TemplateLiteral[7,30]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[28,29] value={"raw":"c","cooked":"c"} tail
        expressions: ImportExpression[12,26]
          source: Literal[19,25] value="b.js" raw="\"b.js\""
```

## prints {"mode":"beautify"}: code

```
import(`a${import("b.js")}c`);
```

## prints {"mode":"copy"}: code

```
import(`a${ import("b.js") }c`)
```
