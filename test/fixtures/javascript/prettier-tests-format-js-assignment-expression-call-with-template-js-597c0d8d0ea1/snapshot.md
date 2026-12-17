## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,23] ([23,24] `[24,25] template[25,52] `[52,53] )[53,54] ([54,55] {[55,56] name[59,67] :[67,68] name[69,74] ,[74,75] }[76,77] )[77,78] ;[78,79] const[81,86] name[87,93] =[94,95] name[97,105] ([105,106] `[106,107] template[107,125] `[125,126] )[126,127] ([127,128] {[128,129] name[133,134] :[134,135] name[136,137] .[137,138] name[138,152] ([152,153] [[153,154] ][154,155] )[155,156] ,[156,157] }[159,160] )[160,161] ;[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: VariableDeclaration[0,79] kind="const"
    declarations: VariableDeclarator[6,78]
      id: Identifier[6,12] name="result"
      init: CallExpression[15,78]
        callee: CallExpression[15,54]
          callee: Identifier[15,23] name="template"
          arguments: TemplateLiteral[24,53]
            quasis: TemplateElement[25,52] value={"raw":"\n  if (SOME_VAR === \"\") {}\n","cooked":"\n  if (SOME_VAR === \"\") {}\n"} tail
        arguments: ObjectExpression[55,77]
          properties: Property[59,74] kind="init"
            key: Identifier[59,67] name="SOME_VAR"
            value: Identifier[69,74] name="value"
  body[1]: VariableDeclaration[81,162] kind="const"
    declarations: VariableDeclarator[87,161]
      id: Identifier[87,93] name="output"
      init: CallExpression[97,161]
        callee: CallExpression[97,127]
          callee: Identifier[97,105] name="template"
          arguments: TemplateLiteral[106,126]
            quasis: TemplateElement[107,125] value={"raw":"function f() %%A%%","cooked":"function f() %%A%%"} tail
        arguments: ObjectExpression[128,160]
          properties: Property[133,156] kind="init"
            key: Identifier[133,134] name="A"
            value: CallExpression[136,156]
              callee: MemberExpression[136,152]
                object: Identifier[136,137] name="t"
                property: Identifier[138,152] name="blockStatement"
              arguments: ArrayExpression[153,155]
```

## prints {"mode":"beautify"}: code

```
const result = template(`
  if (SOME_VAR === "") {}
`)({
    SOME_VAR: value
  });

const output = template(`function f() %%A%%`)({
    A: t.blockStatement([])
  });
```

## prints {"mode":"minify"}: code

```
const result=template(`\n  if (SOME_VAR === "") {}\n`)({SOME_VAR:value});const output=template(`function f() %%A%%`)({A:t.blockStatement([])});
```

## prints {"mode":"copy"}: code

```
const result = template(`
  if (SOME_VAR === "") {}
`)({
  SOME_VAR: value,
});

const output =
 template(`function f() %%A%%`)({
   A: t.blockStatement([]),
 });

```
