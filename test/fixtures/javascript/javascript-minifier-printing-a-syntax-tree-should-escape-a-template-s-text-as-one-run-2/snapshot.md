## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] `[12,13] template[13,13] ${[13,15] name[15,25] .[25,26] name[26,30] }[30,31] template[31,37] ${[37,39] string[39,44|40,43]="{x}" }[44,45] template[45,50] ${[50,52] `[52,53] template[53,55] `[55,56] }[56,57] template[57,65] ${[65,67] `[67,68] template[68,70] `[70,71] }[71,72] template[72,72] ${[72,74] string[74,79|75,78]="{z}" }[79,80] template[80,80] `[80,81] )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: ExpressionStatement[0,83]
    expression: CallExpression[0,82]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: TemplateLiteral[12,81]
        quasis[0]: TemplateElement[13,13] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[31,37] value={"raw":" has $","cooked":" has $"}
        quasis[2]: TemplateElement[45,50] value={"raw":" and ","cooked":" and "}
        quasis[3]: TemplateElement[57,65] value={"raw":"{y} and ","cooked":"{y} and "}
        quasis[4]: TemplateElement[72,72] value={"raw":"","cooked":""}
        quasis[5]: TemplateElement[80,80] value={"raw":"","cooked":""} tail
        expressions[0]: MemberExpression[15,30]
          object: Identifier[15,25] name="globalThis"
          property: Identifier[26,30] name="name"
        expressions[1]: Literal[39,44] value="{x}" raw="\"{x}\""
        expressions[2]: TemplateLiteral[52,56]
          quasis: TemplateElement[53,55] value={"raw":"a$","cooked":"a$"} tail
        expressions[3]: TemplateLiteral[67,71]
          quasis: TemplateElement[68,70] value={"raw":"b$","cooked":"b$"} tail
        expressions[4]: Literal[74,79] value="{z}" raw="\"{z}\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  `${globalThis.name} has $${"{x}"} and ${`a$`}{y} and ${`b$`}${"{z}"}`
);
```

## prints {"mode":"minify"}: code

```
console.log(`${globalThis.name} has $${"{x}"} and ${`a$`}{y} and ${`b$`}${"{z}"}`);
```

## prints {"mode":"copy"}: code

```
console.log(`${globalThis.name} has $${"{x}"} and ${`a$`}{y} and ${`b$`}${"{z}"}`);

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(`${globalThis.name} has \${x} and a\${y} and b\${z}`);
```
