## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,120|79,120|77,79]// name[121,124] name[125,126] ;[126,127] export[128,134] default[135,142] ([143,144] name[144,145] =[146,147] {[148,149] }[149,150] )[150,151] `[151,152] template[152,153] `[153,154] ;[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: VariableDeclaration[121,127] kind="let"
    declarations: VariableDeclarator[125,126]
      id: Identifier[125,126] name="t"
  body[1]: ExportDefaultDeclaration[128,155]
    declaration: TaggedTemplateExpression[143,154]
      tag: AssignmentExpression[144,150] operator="="
        left: Identifier[144,145] name="t"
        right: ObjectExpression[148,150]
      quasi: TemplateLiteral[151,154]
        quasis: TemplateElement[152,153] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
let t;
export default (t = {})`x`;
```

## prints {"mode":"minify"}: code

```
let t;export default(t={})`x`;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export default{}`x`;
```

## prints {"mode":"copy"}: code

```
// The write is unread, so the template tags the object it sets, which opens
// `export default` bare as a literal does.
let t;
export default (t = {})`x`;

```
