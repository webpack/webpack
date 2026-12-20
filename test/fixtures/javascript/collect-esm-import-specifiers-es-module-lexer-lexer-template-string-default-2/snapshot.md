## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,18] .[18,19] name[19,22] ;[22,23] export[32,38] default[39,46] name[47,50] `[50,51] template[51,76] `[76,77] ;[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="const"
    declarations: VariableDeclarator[6,22]
      id: Identifier[6,9] name="css"
      init: MemberExpression[12,22]
        object: Identifier[12,18] name="String"
        property: Identifier[19,22] name="raw"
  body[1]: ExportDefaultDeclaration[32,78]
    declaration: TaggedTemplateExpression[47,77]
      tag: Identifier[47,50] name="css"
      quasi: TemplateLiteral[50,77]
        quasis: TemplateElement[51,76] value={"raw":":host { solid 1px black }","cooked":":host { solid 1px black }"} tail
```

## prints {"mode":"beautify"}: code

```
const css = String.raw;
export default css`:host { solid 1px black }`;
```

## prints {"mode":"minify"}: code

```
const css=String.raw;export default css`:host { solid 1px black }`;
```

## prints {"mode":"copy"}: code

```
const css = String.raw;
        export default css`:host { solid 1px black }`;
```
