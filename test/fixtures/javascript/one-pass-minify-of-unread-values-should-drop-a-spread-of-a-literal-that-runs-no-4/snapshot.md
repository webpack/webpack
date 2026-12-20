## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ([8,9] ...[9,12] [[12,13] num[13,14] ][14,15] )[15,16] ,[16,17] name[17,21] .[21,22] name[22,25] ([25,26] ...[26,29] `[29,30] template[30,31] `[31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: SequenceExpression[0,33]
      expressions[0]: CallExpression[0,16]
        callee: MemberExpression[0,8]
          object: Identifier[0,4] name="Math"
          property: Identifier[5,8] name="sin"
        arguments: SpreadElement[9,15]
          argument: ArrayExpression[12,15]
            elements: Literal[13,14] value=1 raw="1"
      expressions[1]: CallExpression[17,33]
        callee: MemberExpression[17,25]
          object: Identifier[17,21] name="Math"
          property: Identifier[22,25] name="cos"
        arguments: SpreadElement[26,32]
          argument: TemplateLiteral[29,32]
            quasis: TemplateElement[30,31] value={"raw":"1","cooked":"1"} tail
```

## prints {"mode":"beautify"}: code

```
Math.sin(...[1]), Math.cos(...`1`);
```

## prints {"mode":"minify"}: code

```
Math.sin(...[1]),Math.cos(...`1`);
```

## prints {"mode":"copy"}: code

```
Math.sin(...[1]),Math.cos(...`1`)
```
