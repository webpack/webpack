## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] `[12,13] template[13,13] ${[13,15] name[15,25] .[25,26] name[26,30] }[30,31] template[31,33] ${[33,35] `[35,36] template[36,37] ${[37,39] name[39,49] .[49,50] name[50,54] }[54,55] template[55,56] `[56,57] }[57,58] template[58,58] ${[58,60] string[60,65|61,64]="{z}" }[65,66] template[66,68] ${[68,70] `[70,71] template[71,72] ${[72,74] name[74,84] .[84,85] name[85,89] }[89,90] template[90,90] `[90,91] }[91,92] template[92,92] ${[92,94] string[94,97|95,96]="e" }[97,98] template[98,98] `[98,99] )[99,100] ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body: ExpressionStatement[0,101]
    expression: CallExpression[0,100]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: TemplateLiteral[12,99]
        quasis[0]: TemplateElement[13,13] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[31,33] value={"raw":" a","cooked":" a"}
        quasis[2]: TemplateElement[58,58] value={"raw":"","cooked":""}
        quasis[3]: TemplateElement[66,68] value={"raw":" c","cooked":" c"}
        quasis[4]: TemplateElement[92,92] value={"raw":"","cooked":""}
        quasis[5]: TemplateElement[98,98] value={"raw":"","cooked":""} tail
        expressions[0]: MemberExpression[15,30]
          object: Identifier[15,25] name="globalThis"
          property: Identifier[26,30] name="name"
        expressions[1]: TemplateLiteral[35,57]
          quasis[0]: TemplateElement[36,37] value={"raw":"b","cooked":"b"}
          quasis[1]: TemplateElement[55,56] value={"raw":"$","cooked":"$"} tail
          expressions: MemberExpression[39,54]
            object: Identifier[39,49] name="globalThis"
            property: Identifier[50,54] name="name"
        expressions[2]: Literal[60,65] value="{z}" raw="\"{z}\""
        expressions[3]: TemplateLiteral[70,91]
          quasis[0]: TemplateElement[71,72] value={"raw":"d","cooked":"d"}
          quasis[1]: TemplateElement[90,90] value={"raw":"","cooked":""} tail
          expressions: MemberExpression[74,89]
            object: Identifier[74,84] name="globalThis"
            property: Identifier[85,89] name="name"
        expressions[4]: Literal[94,97] value="e" raw="\"e\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  `${globalThis.name} a${`b${globalThis.name}$`}${"{z}"} c${`d${globalThis.name}`}${"e"}`
);
```

## prints {"mode":"minify"}: code

```
console.log(`${globalThis.name} a${`b${globalThis.name}$`}${"{z}"} c${`d${globalThis.name}`}${"e"}`);
```

## prints {"mode":"copy"}: code

```
console.log(`${globalThis.name} a${`b${globalThis.name}$`}${"{z}"} c${`d${globalThis.name}`}${"e"}`);

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(`${globalThis.name} a${`b${globalThis.name}$`}{z} cd${globalThis.name}e`);
```
