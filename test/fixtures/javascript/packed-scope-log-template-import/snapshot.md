## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] name[18,19] )[19,20] =>[21,23] import[24,30] ([30,31] `[31,32] template[32,38] ${[38,40] name[40,41] }[41,42] template[42,45] `[45,46] )[46,47] ;[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExportNamedDeclaration[0,48]
    declaration: VariableDeclaration[7,48] kind="const"
      declarations: VariableDeclarator[13,47]
        id: Identifier[13,14] name="f"
        init: ArrowFunctionExpression[17,47] expression
          params: Identifier[18,19] name="x"
          body: ImportExpression[24,47]
            source: TemplateLiteral[31,46]
              quasis[0]: TemplateElement[32,38] value={"raw":"./dir/","cooked":"./dir/"}
              quasis[1]: TemplateElement[42,45] value={"raw":".js","cooked":".js"} tail
              expressions: Identifier[40,41] name="x"
```

## prints {"mode":"beautify"}: code

```
export const f = (x) => import(`./dir/${x}.js`);
```

## prints {"mode":"minify"}: code

```
export const f=x=>import(`./dir/${x}.js`);
```

## prints {"mode":"copy"}: code

```
export const f = (x) => import(`./dir/${x}.js`);

```
