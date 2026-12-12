## tokenizes: tokens

```
name[0,6] =[9,10] name[13,18] import[19,25] ([25,26] `[26,27] template[27,73] `[73,74] )[74,75] ;[75,76] name[78,84] =[87,88] name[91,96] import[97,103] ([103,104] name[104,110] .[110,111] name[111,114] `[114,115] template[115,161] `[161,162] )[162,163] ;[163,164] end=165
```

## parses: tree

```
Program[0,165] sourceType="module"
  body[0]: ExpressionStatement[0,76]
    expression: AssignmentExpression[0,75] operator="="
      left: Identifier[0,6] name="module"
      right: AwaitExpression[13,75]
        argument: ImportExpression[19,75]
          source: TemplateLiteral[26,74]
            quasis: TemplateElement[27,73] value={"raw":"data:text/javascript,\n    console.log(\"RUN\");\n","cooked":"data:text/javascript,\n    console.log(\"RUN\");\n"} tail
  body[1]: ExpressionStatement[78,164]
    expression: AssignmentExpression[78,163] operator="="
      left: Identifier[78,84] name="module"
      right: AwaitExpression[91,163]
        argument: ImportExpression[97,163]
          source: TaggedTemplateExpression[104,162]
            tag: MemberExpression[104,114]
              object: Identifier[104,110] name="String"
              property: Identifier[111,114] name="raw"
            quasi: TemplateLiteral[114,162]
              quasis: TemplateElement[115,161] value={"raw":"data:text/javascript,\n    console.log(\"RUN\");\n","cooked":"data:text/javascript,\n    console.log(\"RUN\");\n"} tail
```

## prints {"mode":"beautify"}: code

```
module = await import(`data:text/javascript,\n    console.log("RUN");\n`);
module = await import(String.raw`data:text/javascript,
    console.log("RUN");
`);
```

## prints {"mode":"minify"}: code

```
module=await import(`data:text/javascript,\n    console.log("RUN");\n`);module=await import(String.raw`data:text/javascript,
    console.log("RUN");
`);
```

## prints {"mode":"copy"}: code

```
module   =   await import(`data:text/javascript,
    console.log("RUN");
`);

module   =   await import(String.raw`data:text/javascript,
    console.log("RUN");
`);

```
