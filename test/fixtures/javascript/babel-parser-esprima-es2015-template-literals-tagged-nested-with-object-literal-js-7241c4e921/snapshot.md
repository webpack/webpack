## tokenizes: tokens

```
name[0,3] `[3,4] template[4,10] ${[10,12] `[12,13] template[13,20] ${[20,22] `[22,23] template[23,29] `[29,30] +/-[31,32] {[33,34] }[34,35] }[35,36] template[36,41] `[41,42] }[42,43] template[43,43] `[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: TaggedTemplateExpression[0,44]
      tag: Identifier[0,3] name="raw"
      quasi: TemplateLiteral[3,44]
        quasis[0]: TemplateElement[4,10] value={"raw":"token ","cooked":"token "}
        quasis[1]: TemplateElement[43,43] value={"raw":"","cooked":""} tail
        expressions: TemplateLiteral[12,42]
          quasis[0]: TemplateElement[13,20] value={"raw":"nested ","cooked":"nested "}
          quasis[1]: TemplateElement[36,41] value={"raw":" blah","cooked":" blah"} tail
          expressions: BinaryExpression[22,35] operator="+"
            left: TemplateLiteral[22,30]
              quasis: TemplateElement[23,29] value={"raw":"deeply","cooked":"deeply"} tail
            right: ObjectExpression[33,35]
```

## prints {"mode":"beautify"}: code

```
raw`token ${`nested ${`deeply` + {}} blah`}`;
```

## prints {"mode":"minify"}: code

```
raw`token ${`nested ${`deeply`+{}} blah`}`;
```

## prints {"mode":"copy"}: code

```
raw`token ${`nested ${`deeply` + {}} blah`}`

```
