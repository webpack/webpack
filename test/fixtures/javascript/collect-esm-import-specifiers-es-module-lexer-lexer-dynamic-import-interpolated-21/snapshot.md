## tokenizes: tokens

```
import[0,6] ([6,7] `[8,9] template[9,9] ${[9,11] ([11,12] name[12,22] .[22,23] name[23,44] =[45,46] true[47,51] ,[51,52] string[53,56|54,55]="x" )[56,57] }[57,58] template[58,61] `[61,62] )[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExpressionStatement[0,63]
    expression: ImportExpression[0,63]
      source: TemplateLiteral[8,62]
        quasis[0]: TemplateElement[9,9] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[58,61] value={"raw":".js","cooked":".js"} tail
        expressions: SequenceExpression[12,56]
          expressions[0]: AssignmentExpression[12,51] operator="="
            left: MemberExpression[12,44]
              object: Identifier[12,22] name="globalThis"
              property: Identifier[23,44] name="__templateGlobEvalRan"
            right: Literal[47,51] value=true raw="true"
          expressions[1]: Literal[53,56] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import(`${globalThis.__templateGlobEvalRan = true, "x"}.js`);
```

## prints {"mode":"minify"}: code

```
import(`${globalThis.__templateGlobEvalRan=true,"x"}.js`);
```

## prints {"mode":"copy"}: code

```
import( `${(globalThis.__templateGlobEvalRan = true, "x")}.js`)
```
